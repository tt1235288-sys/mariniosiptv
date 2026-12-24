import type { Metadata } from 'next';
import { CONSTANTS, SHARE_IMAGE } from '@/lib/seo';
import HomePage from './components/HomePage';

const baseUrl = `https://${CONSTANTS.DOMAIN}`;

// Title and description come from the root layout defaults.
export const metadata: Metadata = {
  alternates: { canonical: `${baseUrl}/` },
  openGraph: {
    title: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
    description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
    url: `${baseUrl}/`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ ...SHARE_IMAGE, alt: `${CONSTANTS.FOCUS_KEYWORD} - Premium IPTV Service` }],
  },
};

// Service Schema
const ServiceSchema = () => (
  <script
    type="application/ld+json"
    id="service-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `${CONSTANTS.BRAND_NAME} IPTV Subscription`,
        alternateName: CONSTANTS.FOCUS_KEYWORD,
        serviceType: 'IPTV Subscription',
        provider: {
          '@type': 'Organization',
          name: CONSTANTS.BRAND_NAME,
        },
        description: `Stream 15,000+ live channels, sports PPV & 60K+ 4K movies with ${CONSTANTS.FOCUS_KEYWORD}. Fast activation, anti-freeze servers & zero buffering. Start your trial today!`,
        areaServed: 'Worldwide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Subscription Plans',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Starter Plan',
              },
              price: '30',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Value Plan',
              },
              price: '50',
              priceCurrency: 'USD',
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Ultimate Plan',
              },
              price: '80',
              priceCurrency: 'USD',
            },
          ],
        },
      }),
    }}
  />
);

// FAQ Schema
const FAQSchema = () => (
  <script
    type="application/ld+json"
    id="faq-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is Marinios IPTV?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Marinios IPTV is a premium IPTV subscription service offering 15,000+ live channels and 60,000+ VODs in 4K quality with anti-freeze technology.',
            },
          },
          {
            '@type': 'Question',
            name: 'What devices support Marinios IPTV?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Marinios IPTV works on all major devices including Smart TVs, Android, iOS, Firestick, MAG boxes, and PC/Mac.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does Marinios IPTV offer a free trial?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Marinios IPTV offers a 7-day money-back guarantee, allowing you to test the service risk-free.',
            },
          },
        ],
      }),
    }}
  />
);

// WebPage Schema
const WebPageSchema = () => (
  <script
    type="application/ld+json"
    id="webpage-schema"
    suppressHydrationWarning
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${CONSTANTS.FOCUS_KEYWORD} - Best IPTV Service 2026`,
        description: `Stream 15,000+ Live Channels & 60,000+ VODs in 4K. Fast activation, anti-freeze tech, 24/7 support.`,
        url: `${baseUrl}/`,
        primaryImageOfPage: {
          '@type': 'ImageObject',
          ...SHARE_IMAGE,
        },
      }),
    }}
  />
);

export default function Page() {
  return (
    <>
      <ServiceSchema />
      <FAQSchema />
      <WebPageSchema />
      <HomePage />
    </>
  );
}
