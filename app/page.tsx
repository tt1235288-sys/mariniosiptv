import type { Metadata } from 'next';
import { CONSTANTS, SHARE_IMAGE } from '@/lib/seo';
import { SITE_DESCRIPTION, catalogOffers } from '@/lib/plans';
import { HOME_FAQS, faqSchema } from '@/lib/faqs';
import { latestPosts } from '@/lib/blog';
import HomePage from './components/HomePage';

const baseUrl = `https://${CONSTANTS.DOMAIN}`;

// Title and description come from the root layout defaults.
export const metadata: Metadata = {
  alternates: { canonical: `${baseUrl}/` },
  openGraph: {
    title: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
    description: SITE_DESCRIPTION,
    url: `${baseUrl}/`,
    siteName: CONSTANTS.BRAND_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ ...SHARE_IMAGE, alt: `${CONSTANTS.FOCUS_KEYWORD} - Premium IPTV Service` }],
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${CONSTANTS.BRAND_NAME} Subscription`,
  serviceType: 'IPTV Subscription',
  provider: { '@type': 'Organization', name: CONSTANTS.BRAND_NAME },
  description: SITE_DESCRIPTION,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Subscription Plans',
    itemListElement: catalogOffers(`${baseUrl}/pricing`),
  },
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: `${CONSTANTS.FOCUS_KEYWORD} - Premium 4K Streaming & Live TV 2026`,
  description: SITE_DESCRIPTION,
  url: `${baseUrl}/`,
  primaryImageOfPage: { '@type': 'ImageObject', ...SHARE_IMAGE },
};

const JsonLd = ({ id, data }: { id: string; data: object }) => (
  <script
    type="application/ld+json"
    id={id}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);

export default function Page() {
  return (
    <>
      <JsonLd id="service-schema" data={serviceSchema} />
      <JsonLd id="faq-schema" data={faqSchema(HOME_FAQS)} />
      <JsonLd id="webpage-schema" data={webPageSchema} />
      <HomePage posts={latestPosts(3)} />
    </>
  );
}
