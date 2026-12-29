const SESSION_KEY = 'fsy_visit_tracked';

export function trackPageView(): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname.startsWith('/insights')) return;

  try {
    if (window.sessionStorage.getItem(SESSION_KEY)) return;
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage restrictions
  }

  const payload = JSON.stringify({
    type: 'pageview',
    path: window.location.pathname,
    referrer: document.referrer || '',
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/track', blob);
      return;
    }
  } catch {
    // Fall back to keepalive fetch
  }

  void fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // Silent failure — never interrupt visitor experience
  });
}

export function trackOutboundClick(target: string): void {
  if (typeof window === 'undefined') return;

  const payload = JSON.stringify({
    type: 'click',
    target,
    path: window.location.pathname,
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/track', blob);
      return;
    }
  } catch {
    // Fall back to keepalive fetch
  }

  void fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // Silent failure
  });
}
