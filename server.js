import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const DIST_DIR = resolve(__dirname, 'dist');
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const firebaseConfig = JSON.parse(
  readFileSync(resolve(__dirname, 'firebase-applet-config.json'), 'utf8'),
);

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({ projectId: firebaseConfig.projectId });

const adminAuth = getAuth(adminApp);
const db = getFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const OWNER_EMAIL = 'shiyunn.dream@gmail.com';

const HASH_SALT = `${firebaseConfig.projectId}:${process.env.K_SERVICE || 'fsy-landing-page'}`;
const BOT_REGEX =
  /bot|crawler|spider|slurp|mediapartners|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|go-http-client|facebookexternalhit|linkedinbot|twitterbot|slackbot|whatsapp|preview/i;
const VALID_CLICK_TARGETS = new Set([
  'batch-vision',
  'sg-dataviz',
  'sg-nearby',
  'tell-me-how',
  'linkedin-header',
  'linkedin-hero',
  'linkedin-roadmap',
  'linkedin-cta',
  'linkedin-footer',
  'youtube-footer',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

function cacheControlFor(filePath) {
  if (filePath.includes('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (filePath.endsWith('.html')) {
    return 'no-cache, no-store, must-revalidate';
  }
  return 'public, max-age=86400';
}

function getSingaporeDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

function classifyDevice(userAgent) {
  const ua = (userAgent || '').toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(ua)) return 'tablet';
  if (/mobi|android|iphone|ipod/.test(ua)) return 'mobile';
  return 'desktop';
}

function extractReferrerKey(rawReferrer, hostHeader) {
  if (!rawReferrer || typeof rawReferrer !== 'string') return 'direct';
  try {
    const parsed = new URL(rawReferrer);
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (!hostname) return 'direct';
    const currentHost = (hostHeader || '').toLowerCase().split(':')[0].replace(/^www\./, '');
    if (hostname === currentHost || hostname === 'fsyhub.cloud.run' || hostname.endsWith('.run.app')) {
      return 'direct';
    }
    if (hostname.includes('linkedin.com') || hostname === 'lnkd.in') return 'linkedin';
    if (hostname.includes('google.')) return 'google';
    if (hostname.includes('youtube.com') || hostname === 'youtu.be') return 'youtube';
    if (hostname.includes('github.com')) return 'github';
    return hostname.replace(/[^a-z0-9-]/g, '_').slice(0, 40) || 'other';
  } catch {
    return 'direct';
  }
}

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function readJsonBody(req, maxBytes = 4096) {
  return new Promise((resolveBody, rejectBody) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        rejectBody(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8').trim();
        resolveBody(text ? JSON.parse(text) : {});
      } catch {
        resolveBody({});
      }
    });
    req.on('error', rejectBody);
  });
}

async function handleTrack(req, res) {
  const ua = String(req.headers['user-agent'] || '');
  if (!ua || BOT_REGEX.test(ua)) {
    res.writeHead(204, SECURITY_HEADERS);
    res.end();
    return;
  }

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch {
    res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Invalid payload' }));
    return;
  }

  const eventType = body.type === 'click' ? 'click' : 'pageview';
  const reqPath = typeof body.path === 'string' ? body.path : '/';

  // Never count visits to the owner's private insights dashboard
  if (reqPath.startsWith('/insights')) {
    res.writeHead(204, SECURITY_HEADERS);
    res.end();
    return;
  }

  const dateKey = getSingaporeDateKey();
  const nowIso = new Date().toISOString();
  const summaryRef = db.collection('analytics_summary').doc('global');
  const dailyRef = db.collection('analytics_daily').doc(dateKey);

  try {
    if (eventType === 'click') {
      const target = typeof body.target === 'string' ? body.target : '';
      if (!VALID_CLICK_TARGETS.has(target)) {
        res.writeHead(204, SECURITY_HEADERS);
        res.end();
        return;
      }

      await Promise.all([
        summaryRef.set(
          {
            totalViews: FieldValue.increment(0),
            uniqueVisitors: FieldValue.increment(0),
            totalClicks: FieldValue.increment(1),
            clicks: { [target]: FieldValue.increment(1) },
            updatedAt: nowIso,
          },
          { merge: true },
        ),
        dailyRef.set(
          {
            date: dateKey,
            views: FieldValue.increment(0),
            uniqueVisitors: FieldValue.increment(0),
            clicks: FieldValue.increment(1),
            updatedAt: nowIso,
          },
          { merge: true },
        ),
      ]);

      res.writeHead(204, SECURITY_HEADERS);
      res.end();
      return;
    }

    const device = classifyDevice(ua);
    const referrerKey = extractReferrerKey(body.referrer, req.headers.host);
    const ip = getClientIp(req);
    const visitorHash = createHash('sha256')
      .update(`${HASH_SALT}|${dateKey}|${ip}|${ua}`)
      .digest('hex')
      .slice(0, 24);
    const visitorDocRef = db.collection('analytics_visitors').doc(`${dateKey}_${visitorHash}`);

    let isNewUniqueToday = false;
    try {
      await visitorDocRef.create({
        date: dateKey,
        createdAt: nowIso,
      });
      isNewUniqueToday = true;
    } catch (err) {
      // Code 6 = ALREADY_EXISTS in Firestore gRPC
      if (err && (err.code === 6 || String(err.message || '').includes('ALREADY_EXISTS'))) {
        isNewUniqueToday = false;
      } else {
        throw err;
      }
    }

    const uniqueInc = isNewUniqueToday ? 1 : 0;

    await Promise.all([
      summaryRef.set(
        {
          totalViews: FieldValue.increment(1),
          uniqueVisitors: FieldValue.increment(uniqueInc),
          totalClicks: FieldValue.increment(0),
          referrers: { [referrerKey]: FieldValue.increment(1) },
          devices: { [device]: FieldValue.increment(1) },
          updatedAt: nowIso,
        },
        { merge: true },
      ),
      dailyRef.set(
        {
          date: dateKey,
          views: FieldValue.increment(1),
          uniqueVisitors: FieldValue.increment(uniqueInc),
          clicks: FieldValue.increment(0),
          referrers: { [referrerKey]: FieldValue.increment(1) },
          updatedAt: nowIso,
        },
        { merge: true },
      ),
    ]);
  } catch (err) {
    console.error('Analytics track error:', err instanceof Error ? err.message : err);
  }

  res.writeHead(204, SECURITY_HEADERS);
  res.end();
}

async function handleGetAnalytics(req, res) {
  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    res.writeHead(401, {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({ error: 'Authentication required.' }));
    return;
  }

  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(token);
  } catch {
    res.writeHead(401, {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({ error: 'Invalid or expired authentication token.' }));
    return;
  }

  const email = (decoded.email || '').toLowerCase();
  if (!decoded.email_verified || email !== OWNER_EMAIL) {
    res.writeHead(403, {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({ error: 'Access denied. Only the site owner can view analytics.' }));
    return;
  }

  try {
    const [summarySnap, dailySnap] = await Promise.all([
      db.collection('analytics_summary').doc('global').get(),
      db.collection('analytics_daily').orderBy('date', 'desc').limit(30).get(),
    ]);

    const summary = summarySnap.exists
      ? summarySnap.data()
      : {
          totalViews: 0,
          uniqueVisitors: 0,
          totalClicks: 0,
          referrers: {},
          clicks: {},
          devices: {},
          updatedAt: null,
        };

    const daily = dailySnap.docs
      .map((doc) => doc.data())
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(
      JSON.stringify({
        summary,
        daily,
        todayKey: getSingaporeDateKey(),
        timezone: 'Asia/Singapore',
      }),
    );
  } catch (err) {
    console.error('Analytics read error:', err instanceof Error ? err.message : err);
    res.writeHead(500, {
      ...SECURITY_HEADERS,
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    res.end(JSON.stringify({ error: 'Failed to load analytics data.' }));
  }
}

async function resolveFile(urlPathname) {
  let cleanPath = '/';
  try {
    cleanPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalized = normalize(cleanPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const relativePath = normalized === '/' ? 'index.html' : normalized.replace(/^\/+/, '');
  const candidate = resolve(DIST_DIR, relativePath);

  if (!candidate.startsWith(DIST_DIR)) {
    return null;
  }

  try {
    const info = await stat(candidate);
    if (info.isFile()) {
      return candidate;
    }
    if (info.isDirectory()) {
      const nestedIndex = join(candidate, 'index.html');
      const nestedInfo = await stat(nestedIndex);
      if (nestedInfo.isFile()) {
        return nestedIndex;
      }
    }
  } catch {
    // Fall through to SPA fallback below
  }

  if (!extname(relativePath)) {
    return join(DIST_DIR, 'index.html');
  }
  return null;
}

const server = createServer(async (req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (reqUrl.pathname === '/api/track' && req.method === 'POST') {
    await handleTrack(req, res);
    return;
  }

  if (reqUrl.pathname === '/api/analytics' && req.method === 'GET') {
    await handleGetAnalytics(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  if (reqUrl.pathname === '/healthz') {
    res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  const targetPathname = reqUrl.pathname === '/favicon.ico' ? '/favicon.svg' : reqUrl.pathname;
  const filePath = await resolveFile(targetPathname);
  if (!filePath) {
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  try {
    const body = await readFile(filePath);
    const ext = extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Cache-Control': cacheControlFor(filePath),
      'Content-Length': body.byteLength,
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    res.end(body);
  } catch {
    res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
