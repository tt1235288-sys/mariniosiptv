'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { GoogleAnalytics } from '@next/third-parties/google';
import {
  GA_ID,
  onOpenConsentSettings,
  openConsentSettings,
  readConsent,
  saveConsent,
  subscribeConsent,
  type Consent,
} from '@/lib/consent';

// Loads Google Analytics only after the visitor accepts. Nothing is requested from Google before that.
export default function AnalyticsConsent() {
  // null on the server and during hydration, so the banner never appears in the static HTML.
  const consent = useSyncExternalStore<Consent | null>(subscribeConsent, readConsent, () => null);
  const [reopened, setReopened] = useState(false);

  useEffect(() => onOpenConsentSettings(() => setReopened(true)), []);

  const choose = (choice: 'granted' | 'denied') => {
    setReopened(false);
    saveConsent(choice);
  };

  const buttonClass =
    'flex-1 rounded-full border border-yellow-400 px-4 py-2.5 text-sm font-bold text-yellow-400 transition-colors hover:bg-yellow-400 hover:text-slate-950';

  return (
    <>
      {consent === 'granted' && <GoogleAnalytics gaId={GA_ID} />}

      {(consent === 'unset' || (consent !== null && reopened)) && (
        <section
          aria-label="Analytics cookies"
          className="fixed bottom-24 left-4 right-4 z-40 rounded-2xl border border-white/15 bg-slate-900 p-5 shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
        >
          <p className="text-sm leading-relaxed text-white/80">
            We would like to use Google Analytics cookies to see how visitors use this site. They stay off unless you accept.{' '}
            <Link href="/privacy" className="text-yellow-400 underline">
              Privacy Policy
            </Link>
          </p>
          {reopened && consent !== 'unset' && (
            <p className="mt-2 text-xs text-white/60">
              Current choice: {consent === 'granted' ? 'accepted' : 'declined'}.
            </p>
          )}
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => choose('denied')} className={buttonClass}>
              Decline
            </button>
            <button type="button" onClick={() => choose('granted')} className={buttonClass}>
              Accept
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie Settings
    </button>
  );
}
