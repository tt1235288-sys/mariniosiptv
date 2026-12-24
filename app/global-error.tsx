'use client';

import { useEffect } from 'react';

// Replaces the root layout when the layout itself fails, so it cannot rely on the site's
// stylesheet, header or components.
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#020617',
          color: '#fff',
          fontFamily: 'system-ui, sans-serif',
          textAlign: 'center',
        }}
      >
        <title>Something went wrong</title>
        <h1>Something went wrong</h1>
        <p>The site could not be displayed. Please try again.</p>
        <button
          type="button"
          onClick={reset}
          style={{ padding: '14px 28px', border: 0, borderRadius: 999, background: '#facc15', color: '#020617', fontWeight: 700, cursor: 'pointer' }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
