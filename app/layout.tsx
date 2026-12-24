import type { Metadata, Viewport } from 'next';
import { Poppins, Montserrat } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import SplashLoader from './components/SplashLoader';
import { CONSTANTS, SHARE_IMAGE } from '@/lib/seo';
import { GoogleAnalytics } from '@next/third-parties/google';
import NextTopLoader from 'nextjs-toploader';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const baseUrl = `https://${CONSTANTS.DOMAIN}`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
    template: `%s | ${CONSTANTS.BRAND_NAME}`,
  },
  description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
  authors: [{ name: `${CONSTANTS.BRAND_NAME} Team` }],
  creator: CONSTANTS.BRAND_NAME,
  publisher: CONSTANTS.BRAND_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
    description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        ...SHARE_IMAGE,
        alt: `${CONSTANTS.FOCUS_KEYWORD} - Premium IPTV Service`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
    description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
    images: [`${baseUrl}/img/structer.png`],
  },
  icons: {
    icon: [
      { url: '/img/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/img/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/img/favicons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/img/favicons/favicon-64x64.png', sizes: '64x64', type: 'image/png' },
      { url: '/img/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/img/favicons/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
      { url: '/img/favicons/favicon-256x256.png', sizes: '256x256', type: 'image/png' },
      { url: '/img/favicons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/img/favicons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/img/favicons/favicon.ico',
    apple: [
      { url: '/img/favicons/apple-touch-icon-57x57.png', sizes: '57x57', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-72x72.png', sizes: '72x72', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-114x114.png', sizes: '114x114', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-120x120.png', sizes: '120x120', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-152x152.png', sizes: '152x152', type: 'image/png' },
      { url: '/img/favicons/apple-touch-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/img/favicons/safari-pinned-tab.svg',
        color: '#facc15',
      },
    ],
  },
  manifest: '/img/favicons/site.webmanifest',
  appleWebApp: {
    capable: true,
    title: CONSTANTS.BRAND_NAME,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'msapplication-TileColor': '#0f172a',
    'msapplication-TileImage': '/img/favicons/mstile-144x144.png',
    'msapplication-config': '/img/favicons/browserconfig.xml',
  },
  category: 'entertainment',
  keywords: [
    CONSTANTS.FOCUS_KEYWORD,
    'IPTV service',
    'best IPTV provider',
    '4K streaming',
    'live TV streaming',
    'sports PPV',
    'IPTV subscription',
    'premium IPTV',
    'international channels',
    'IPTV 2026',
    'streaming service',
    'cord cutting',
    'live channels',
    'movies on demand',
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0f172a',
};

// Organization Schema
const OrganizationSchema = () => (
  <script
    type="application/ld+json"
    id="organization-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: CONSTANTS.BRAND_NAME,
        alternateName: CONSTANTS.FOCUS_KEYWORD,
        url: baseUrl,
        logo: `${baseUrl}/img/structer.png`,
        image: `${baseUrl}/img/structer.png`,
        description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
        sameAs: [
          'https://twitter.com/mariniosiptv',
          'https://facebook.com/mariniosiptv',
          'https://instagram.com/mariniosiptv',
          'https://t.me/mariniosiptv',
        ],
      }),
    }}
  />
);

// Website Schema
const WebsiteSchema = () => (
  <script
    type="application/ld+json"
    id="website-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: CONSTANTS.BRAND_NAME,
        alternateName: CONSTANTS.FOCUS_KEYWORD,
        url: baseUrl,
        description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
      }),
    }}
  />
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="thumbnail" content={`${baseUrl}/img/structer.png`} />
      </head>
      <body
        className={`${poppins.className} ${montserrat.variable} antialiased min-h-screen bg-slate-950 text-white`}
        suppressHydrationWarning
      >
        {/* NextTopLoader: Non-blocking branded progress bar */}
        <NextTopLoader
          color="#facc15"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false}
          easing="ease"
          speed={200}
          shadow="0 0 10px #facc15,0 0 5px #facc15"
        />

        {/* Brand Splash Animation (Fades out quickly on client, doesn't block SSR) */}
        <SplashLoader />

        {/* JSON-LD Schemas */}
        <OrganizationSchema />
        <WebsiteSchema />

        <Header />
        {children}
        <Footer />

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-6NR51QZXKL" />

        <FloatingWhatsApp />
      </body>
    </html>
  );
}