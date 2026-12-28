import { Metadata } from 'next';
import { CONSTANTS, SHARE_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(`https://${CONSTANTS.DOMAIN}`),
  title: 'Easy Setup Guide 2026',
  description: `Step-by-step setup guide for Firestick, Smart TV, Android, iOS, Apple TV, PC & Mac with ${CONSTANTS.BRAND_NAME}. Log in and start streaming.`,
  keywords: [
    `${CONSTANTS.FOCUS_KEYWORD} setup`,
    `${CONSTANTS.FOCUS_KEYWORD} guide`,
    `${CONSTANTS.FOCUS_KEYWORD} installation`,
    'IPTV installation guide',
    'Firestick IPTV setup',
    'Smart TV IPTV tutorial',
    'Android IPTV setup',
    'iOS IPTV installation',
    'Apple TV IPTV guide',
    'PC IPTV setup',
    'best IPTV setup guide',
  ],
  alternates: {
    canonical: `https://${CONSTANTS.DOMAIN}/setup`,
  },
  openGraph: {
    title: `Easy Setup Guide 2026 | ${CONSTANTS.BRAND_NAME}`,
    description: `Install ${CONSTANTS.BRAND_NAME} on Firestick, Smart TV, Android, iOS, Apple TV, PC, and Mac.`,
    url: `https://${CONSTANTS.DOMAIN}/setup`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        ...SHARE_IMAGE,
        alt: `${CONSTANTS.BRAND_NAME} Setup Guide`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Easy Setup Guide 2026 | ${CONSTANTS.BRAND_NAME}`,
    description: `Step-by-step installation tutorial for all supported devices.`,
    images: [`https://${CONSTANTS.DOMAIN}/img/structer.png`],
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
};

// JSON-LD HowTo Schema. Mirrors the Firestick steps shown first on the page.
const HowToSchema = () => (
  <script
    type="application/ld+json"
    id="setup-howto-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": `How to Set Up ${CONSTANTS.BRAND_NAME} on Firestick and Android`,
        "description": `Installation steps for ${CONSTANTS.BRAND_NAME} on Firestick and Android devices.`,
        "image": `https://${CONSTANTS.DOMAIN}/img/structer.png`,
        "step": [
          {
            "@type": "HowToStep",
            "name": `Order a Plan on WhatsApp`,
            "text": `Choose a plan on the pricing page and send the prepared order message on WhatsApp. Login details are sent after payment is confirmed.`,
            "position": 1
          },
          {
            "@type": "HowToStep",
            "name": "Enable Unknown Sources",
            "text": "Go to Settings > My Fire TV > Developer Options > Turn ON Apps from Unknown Sources.",
            "position": 2
          },
          {
            "@type": "HowToStep",
            "name": "Install Downloader App",
            "text": "Search for Downloader by AFTVnews in your device app store and install it.",
            "position": 3
          },
          {
            "@type": "HowToStep",
            "name": `Install a Player App`,
            "text": "Install an IPTV player app that supports Xtream Codes login. Support on WhatsApp can confirm the current download link for your device.",
            "position": 4
          },
          {
            "@type": "HowToStep",
            "name": `Login with Credentials`,
            "text": `Open the application and enter your Xtream Codes API username, password, and portal URL.`,
            "position": 5
          }
        ],
        "supply": [
          "Streaming device or Smart TV",
          "Stable internet connection",
          `Active ${CONSTANTS.BRAND_NAME} subscription`
        ],
        "tool": [
          "Downloader application",
          "Media player app"
        ]
      })
    }}
  />
);

// JSON-LD Breadcrumb Schema
const BreadcrumbSchema = () => (
  <script
    type="application/ld+json"
    id="breadcrumb-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": `https://${CONSTANTS.DOMAIN}`
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Setup Guide",
            "item": `https://${CONSTANTS.DOMAIN}/setup`
          }
        ]
      })
    }}
  />
);

export default function SetupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <HowToSchema />
      <BreadcrumbSchema />
      {children}
    </>
  );
}