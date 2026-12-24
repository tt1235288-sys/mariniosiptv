'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 py-24 text-center">
      <h1 className="mb-4 text-3xl font-black uppercase tracking-tight text-white md:text-5xl">Something went wrong</h1>
      <p className="mb-8 max-w-md text-white/60">This page could not be displayed. Please try again.</p>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-yellow-400 px-8 py-4 text-sm font-black uppercase tracking-widest text-slate-950 transition-colors hover:bg-yellow-300"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/20 bg-white/10 px-8 py-4 text-sm font-bold text-white transition-colors hover:border-yellow-400"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
