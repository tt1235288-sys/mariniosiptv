// app/pricing/layout.tsx
import type { Metadata } from 'next';
import { CONSTANTS, SHARE_IMAGE } from '@/lib/seo';
import {
  CHANNEL_COUNT,
  LOWEST_PRICE,
  REFUND_WINDOW_DAYS,
  VOD_COUNT,
  catalogOffers,
  price,
} from '@/lib/plans';
import { PRICING_FAQS, faqSchema } from '@/lib/faqs';

const pricingUrl = `https://${CONSTANTS.DOMAIN}/pricing`;
const pricingDescription = `${CONSTANTS.BRAND_NAME} prepaid plans from ${LOWEST_PRICE} for 3 months to ${price(12, 3)} for 12 months on 3 devices. ${CHANNEL_COUNT} live channels, ordered on WhatsApp.`;

export const metadata: Metadata = {
  metadataBase: new URL(`https://${CONSTANTS.DOMAIN}`),
  title: 'Best Subscription Plans 2026',
  description: pricingDescription,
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
  alternates: {
    canonical: `https://${CONSTANTS.DOMAIN}/pricing`,
  },
  openGraph: {
    title: `Best Subscription Plans 2026 | ${CONSTANTS.BRAND_NAME}`,
    description: pricingDescription,
    url: `https://${CONSTANTS.DOMAIN}/pricing`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        ...SHARE_IMAGE,
        alt: `${CONSTANTS.BRAND_NAME} Subscription Pricing`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Best Subscription Plans 2026 | ${CONSTANTS.BRAND_NAME}`,
    description: pricingDescription,
    images: [`https://${CONSTANTS.DOMAIN}/img/structer.png`],
  },
  category: 'entertainment',
  keywords: [
    `${CONSTANTS.FOCUS_KEYWORD} pricing`,
    `${CONSTANTS.FOCUS_KEYWORD} subscription`,
    `${CONSTANTS.FOCUS_KEYWORD} plans 2026`,
    `${CONSTANTS.FOCUS_KEYWORD} cost`,
    'best subscription plans',
    'cheap streaming subscription',
    'buy 4K streaming service',
    'reliable sports streaming package',
    'anti freeze live TV provider',
    'premium live TV streaming',
  ],
};

// Pricing Page Product & Offer JSON-LD Schema
const PricingPageSchema = () => (
  <script
    type="application/ld+json"
    id="pricing-page-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": `${CONSTANTS.BRAND_NAME} Subscription Plans`,
        "alternateName": CONSTANTS.FOCUS_KEYWORD,
        "image": `https://${CONSTANTS.DOMAIN}/img/structer.png`,
        "description": `Prepaid streaming plans for 3, 6 or 12 months on 1 to 3 devices, with ${CHANNEL_COUNT} live channels and ${VOD_COUNT} movies and series.`,
        "brand": {
          "@type": "Brand",
          "name": CONSTANTS.BRAND_NAME
        },
        "offers": catalogOffers(pricingUrl).map((offer) => ({
          ...offer,
          "hasMerchantReturnPolicy": {
            "@type": "MerchantReturnPolicy",
            "applicableCountry": "US",
            "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
            "merchantReturnDays": REFUND_WINDOW_DAYS,
            "merchantReturnLink": `https://${CONSTANTS.DOMAIN}/refund-policy`
          }
        }))
      })
    }}
  />
);

// FAQ Schema
const PricingFAQSchema = () => (
  <script
    type="application/ld+json"
    id="pricing-faq-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(faqSchema(PRICING_FAQS))
    }}
  />
);

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PricingPageSchema />
      <PricingFAQSchema />
      {children}
    </>
  );
}