import { useEffect, useMemo, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  ArrowLeft,
  BarChart3,
  ExternalLink,
  Eye,
  Lock,
  LogOut,
  MousePointerClick,
  RefreshCw,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  OWNER_EMAIL,
} from '../firebase';

interface SummaryData {
  totalViews: number;
  uniqueVisitors: number;
  totalClicks: number;
  referrers?: Record<string, number>;
  clicks?: Record<string, number>;
  devices?: Record<string, number>;
  updatedAt?: string | null;
}

interface DailyData {
  date: string;
  views: number;
  uniqueVisitors: number;
  clicks: number;
}

const CLICK_LABELS: Record<string, string> = {
  'batch-vision': 'Batch Vision',
  'sg-dataviz': 'SG DataViz',
  'sg-nearby': 'SG Nearby',
  'tell-me-how': 'Tell Me How (YouTube)',
  'linkedin-header': 'LinkedIn (Header)',
  'linkedin-hero': 'LinkedIn (Hero)',
  'linkedin-roadmap': 'LinkedIn (Roadmap)',
  'linkedin-cta': 'LinkedIn (Closing CTA)',
  'linkedin-footer': 'LinkedIn (Footer)',
  'youtube-footer': 'YouTube (Footer)',
};

function formatReferrerLabel(key: string): string {
  if (key === 'direct') return 'Direct / Typed URL';
  if (key === 'linkedin') return 'LinkedIn';
  if (key === 'google') return 'Google Search';
  if (key === 'youtube') return 'YouTube';
  if (key === 'github') return 'GitHub';
  return key.replace(/_/g, '.');
}

function getSingaporeToday(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
}

export function AnalyticsDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [showBrowserFallback, setShowBrowserFallback] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [daily, setDaily] = useState<DailyData[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);

  const isOwner = Boolean(
    user?.email && user.emailVerified && user.email.toLowerCase() === OWNER_EMAIL,
  );

  // Prevent search engines from indexing /insights
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Private Insights · Shi Yun Foo';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);

  useEffect(() => {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return;
    }
    if (window.self !== window.top) {
      setShowBrowserFallback(true);
    }

    const unsubAuth = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubAuth();
  }, []);

  // Attach real-time Firestore listeners ONLY when authenticated as the verified owner
  useEffect(() => {
    if (!user || !isOwner) {
      setSummary(null);
      setDaily([]);
      return;
    }

    setDataError(null);
    const unsubs: Unsubscribe[] = [];

    const summaryUnsub = onSnapshot(
      doc(db, 'analytics_summary', 'global'),
      (snap) => {
        if (snap.exists()) {
          setSummary(snap.data() as SummaryData);
        } else {
          setSummary({
            totalViews: 0,
            uniqueVisitors: 0,
            totalClicks: 0,
            referrers: {},
            clicks: {},
            devices: {},
            updatedAt: null,
          });
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, 'analytics_summary/global');
        } catch (wrapped) {
          setDataError(wrapped instanceof Error ? wrapped.message : String(err));
        }
      },
    );
    unsubs.push(summaryUnsub);

    const dailyQuery = query(
      collection(db, 'analytics_daily'),
      orderBy('date', 'desc'),
      limit(30),
    );
    const dailyUnsub = onSnapshot(
      dailyQuery,
      (snap) => {
        const rows = snap.docs
          .map((d) => d.data() as DailyData)
          .sort((a, b) => a.date.localeCompare(b.date));
        setDaily(rows);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, 'analytics_daily');
        } catch (wrapped) {
          setDataError(wrapped instanceof Error ? wrapped.message : String(err));
        }
      },
    );
    unsubs.push(dailyUnsub);

    return () => {
      unsubs.forEach((u) => u());
    };
  }, [user, isOwner]);

  const handleSignIn = async () => {
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return;
    }

    setSigningIn(true);
    setAuthError(null);
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: string }).code)
          : '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/unauthorized-domain'
      ) {
        setShowBrowserFallback(true);
      }
      setAuthError(
        err instanceof Error ? err.message : 'Unable to complete Google Sign-In.',
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const todayKey = useMemo(() => getSingaporeToday(), []);

  const todayStats = useMemo(
    () => daily.find((d) => d.date === todayKey) || { date: todayKey, views: 0, uniqueVisitors: 0, clicks: 0 },
    [daily, todayKey],
  );

  const last7DaysStats = useMemo(() => {
    const recent = daily.slice(-7);
    return recent.reduce(
      (acc, d) => ({
        views: acc.views + (d.views || 0),
        uniqueVisitors: acc.uniqueVisitors + (d.uniqueVisitors || 0),
        clicks: acc.clicks + (d.clicks || 0),
      }),
      { views: 0, uniqueVisitors: 0, clicks: 0 },
    );
  }, [daily]);

  const maxDailyViews = useMemo(
    () => Math.max(1, ...daily.map((d) => d.views || 0)),
    [daily],
  );

  const referrerList = useMemo(() => {
    const map = summary?.referrers || {};
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
  }, [summary]);

  const clickList = useMemo(() => {
    const map = summary?.clicks || {};
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);
  }, [summary]);

  const deviceList = useMemo(() => {
    const map = summary?.devices || {};
    const total = Object.values(map).reduce((s, n) => s + n, 0) || 1;
    return (['desktop', 'mobile', 'tablet'] as const).map((key) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1),
      count: map[key] || 0,
      pct: Math.round(((map[key] || 0) / total) * 100),
    }));
  }, [summary]);

  const standaloneHref = typeof window !== 'undefined' ? window.location.href : '/insights';

  return (
    <div className="min-h-dvh bg-metal-canvas text-water-abyss flex flex-col">
      <header className="border-b border-metal-hairline bg-metal-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-water-abyss text-sky-300">
              <BarChart3 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-display text-base font-bold text-water-abyss">
                Private Visitor Insights
              </h1>
              <p className="font-mono text-[11px] text-metal-steel">
                fsyhub.cloud.run · Owner Only
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-metal-hairline bg-metal-canvas px-3.5 py-2 text-xs font-semibold text-water-abyss hover:bg-metal-mist min-h-[38px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Landing Page</span>
            </a>

            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-water-abyss px-3.5 py-2 text-xs font-semibold text-white hover:bg-water-ocean min-h-[38px]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8">
        {!authReady ? (
          <div className="rounded-2xl border border-metal-hairline bg-metal-surface p-10 text-center text-sm text-metal-steel">
            Checking authentication…
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-metal-hairline bg-metal-surface p-8 text-center shadow-metal">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-water-foam text-water-ocean border border-water-ocean/20">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-water-abyss">
              Owner Sign-In Required
            </h2>
            <p className="mt-2 text-sm text-metal-steel leading-relaxed">
              Visitor analytics are private and hidden from public visitors. Sign in with your
              authorized Google account to view live traffic data.
            </p>

            <button
              type="button"
              onClick={handleSignIn}
              disabled={signingIn}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-water-abyss px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-water-ocean disabled:opacity-60 min-h-[44px]"
            >
              <span>{signingIn ? 'Signing in…' : 'Sign in with Google'}</span>
            </button>

            {showBrowserFallback && (
              <a
                href={standaloneHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-metal-hairline bg-metal-canvas px-4 py-2.5 text-xs font-semibold text-water-ocean hover:bg-water-foam"
              >
                <span>Open in Browser to Sign In</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {authError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800 text-left"
              >
                {authError}
              </p>
            )}
          </div>
        ) : !isOwner ? (
          <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-metal">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-water-abyss">
              Access Restricted
            </h2>
            <p className="mt-2 text-sm text-metal-steel">
              Signed in as <strong className="text-water-abyss">{user.email}</strong>. This
              dashboard is restricted to the site owner only.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-water-abyss px-5 py-2.5 text-xs font-semibold text-white hover:bg-water-ocean min-h-[40px]"
            >
              Switch Google Account
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Live status bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs text-metal-steel">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>
                  Live updates active · Signed in as{' '}
                  <strong className="text-water-abyss">{user.email}</strong>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-metal-steel">
                <RefreshCw className="h-3 w-3" aria-hidden="true" />
                Singapore Time (UTC+8)
              </span>
            </div>

            {dataError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800"
              >
                {dataError}
              </div>
            )}

            {/* Top 4 KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-metal-hairline bg-metal-surface p-5 shadow-metal">
                <div className="flex items-center justify-between text-xs font-semibold text-metal-steel">
                  <span>All-Time Views</span>
                  <Eye className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-water-abyss">
                  {(summary?.totalViews ?? 0).toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-metal-steel">
                  {last7DaysStats.views.toLocaleString()} in last 7 days
                </div>
              </div>

              <div className="rounded-2xl border border-metal-hairline bg-metal-surface p-5 shadow-metal">
                <div className="flex items-center justify-between text-xs font-semibold text-metal-steel">
                  <span>Unique Visitors</span>
                  <Users className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-water-abyss">
                  {(summary?.uniqueVisitors ?? 0).toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-metal-steel">
                  {last7DaysStats.uniqueVisitors.toLocaleString()} in last 7 days
                </div>
              </div>

              <div className="rounded-2xl border border-metal-hairline bg-metal-surface p-5 shadow-metal">
                <div className="flex items-center justify-between text-xs font-semibold text-metal-steel">
                  <span>Today ({todayKey})</span>
                  <BarChart3 className="h-4 w-4 text-water-current" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-water-ocean">
                  {todayStats.views.toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-metal-steel">
                  {todayStats.uniqueVisitors.toLocaleString()} unique today
                </div>
              </div>

              <div className="rounded-2xl border border-metal-hairline bg-metal-surface p-5 shadow-metal">
                <div className="flex items-center justify-between text-xs font-semibold text-metal-steel">
                  <span>Outbound Clicks</span>
                  <MousePointerClick className="h-4 w-4 text-water-ocean" aria-hidden="true" />
                </div>
                <div className="mt-2 font-display text-3xl font-extrabold text-water-abyss">
                  {(summary?.totalClicks ?? 0).toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-metal-steel">
                  Projects &amp; LinkedIn CTAs
                </div>
              </div>
            </div>

            {/* Daily Trend Bar Chart (Last 30 Days) */}
            <section className="rounded-2xl border border-metal-hairline bg-metal-surface p-6 shadow-metal">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-water-abyss">
                  Daily Traffic (Last 30 Days)
                </h2>
                <div className="flex items-center gap-4 text-xs text-metal-steel">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-water-ocean" />
                    Views
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-water-abyss" />
                    Unique
                  </span>
                </div>
              </div>

              {daily.length === 0 ? (
                <p className="mt-6 text-sm text-metal-steel">
                  No visits recorded yet. Open your landing page in another tab to see live stats
                  appear here.
                </p>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <div className="flex items-end gap-2 min-w-[420px] h-44 pt-4">
                    {daily.map((d) => {
                      const viewPct = Math.max(6, Math.round(((d.views || 0) / maxDailyViews) * 100));
                      const uniqPct = Math.max(
                        4,
                        Math.round(((d.uniqueVisitors || 0) / maxDailyViews) * 100),
                      );
                      return (
                        <div
                          key={d.date}
                          className="flex-1 min-w-[26px] flex flex-col items-center gap-1.5 h-full justify-end"
                          title={`${d.date}: ${d.views} views, ${d.uniqueVisitors} unique, ${d.clicks} clicks`}
                        >
                          <div className="w-full flex items-end justify-center gap-1 h-32">
                            <div
                              className="w-2.5 rounded-t bg-water-ocean/85"
                              style={{ height: `${viewPct}%` }}
                            />
                            <div
                              className="w-2.5 rounded-t bg-water-abyss"
                              style={{ height: `${uniqPct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[10px] text-metal-steel">
                            {d.date.slice(5)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>

            {/* Referrers, Outbound Clicks & Devices */}
            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-2xl border border-metal-hairline bg-metal-surface p-6 shadow-metal">
                <h2 className="font-display text-lg font-bold text-water-abyss">
                  Traffic Sources
                </h2>
                {referrerList.length === 0 ? (
                  <p className="mt-4 text-sm text-metal-steel">No referrer data yet.</p>
                ) : (
                  <ul className="mt-4 space-y-3" role="list">
                    {referrerList.map(([key, count]) => {
                      const maxRef = referrerList[0]?.[1] || 1;
                      const width = Math.max(8, Math.round((count / maxRef) * 100));
                      return (
                        <li key={key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-water-abyss">
                              {formatReferrerLabel(key)}
                            </span>
                            <span className="font-mono font-semibold text-water-ocean">
                              {count.toLocaleString()}
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-metal-mist overflow-hidden">
                            <div
                              className="h-full rounded-full bg-water-ocean"
                              style={{ width: `${width}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}

                <div className="mt-6 border-t border-metal-hairline pt-4">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-metal-steel">
                    Devices
                  </h3>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {deviceList.map((dev) => (
                      <div
                        key={dev.label}
                        className="rounded-xl border border-metal-hairline bg-metal-canvas p-3 text-center"
                      >
                        <div className="font-display text-base font-bold text-water-abyss">
                          {dev.pct}%
                        </div>
                        <div className="text-[11px] text-metal-steel">{dev.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-metal-hairline bg-metal-surface p-6 shadow-metal">
                <h2 className="font-display text-lg font-bold text-water-abyss">
                  Project &amp; CTA Clicks
                </h2>
                {clickList.length === 0 ? (
                  <p className="mt-4 text-sm text-metal-steel">No outbound clicks recorded yet.</p>
                ) : (
                  <ul className="mt-4 space-y-3" role="list">
                    {clickList.map(([key, count]) => {
                      const maxClick = clickList[0]?.[1] || 1;
                      const width = Math.max(8, Math.round((count / maxClick) * 100));
                      return (
                        <li key={key} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-water-abyss">
                              {CLICK_LABELS[key] || key}
                            </span>
                            <span className="font-mono font-semibold text-water-abyss">
                              {count.toLocaleString()}
                            </span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-metal-mist overflow-hidden">
                            <div
                              className="h-full rounded-full bg-water-abyss"
                              style={{ width: `${width}%` }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
