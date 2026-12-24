// Visitor choice about Google Analytics, kept in this browser only.
const KEY = 'analytics-consent';
const EVENT = 'analytics-consent-change';

export const GA_ID = 'G-6NR51QZXKL';

export type Consent = 'granted' | 'denied' | 'unset';

// Used when storage is blocked, so the choice still holds until the page is closed.
let fallback: Consent = 'unset';

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'granted' || value === 'denied' ? value : fallback;
  } catch {
    return fallback;
  }
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'));
  const parts = location.hostname.split('.');
  const domains = parts.map((_, i) => parts.slice(i).join('.'));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
  }
}

export function saveConsent(next: 'granted' | 'denied') {
  const previous = readConsent();
  fallback = next;
  try {
    localStorage.setItem(KEY, next);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
  // Google's own switch. It stops a tag that is already running from sending anything more.
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = next === 'denied';
  if (next === 'denied') deleteAnalyticsCookies();
  window.dispatchEvent(new Event(EVENT));
  // A loaded script cannot be unloaded, so withdrawing consent reloads the page without it.
  if (previous === 'granted' && next === 'denied') location.reload();
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

const OPEN_EVENT = 'analytics-consent-open';
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
export function onOpenConsentSettings(callback: () => void) {
  window.addEventListener(OPEN_EVENT, callback);
  return () => window.removeEventListener(OPEN_EVENT, callback);
}
