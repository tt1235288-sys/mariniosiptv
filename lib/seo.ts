import { Metadata } from 'next';

const DOMAIN = 'www.mariniosiptv.vip';
const FOCUS_KEYWORD = 'Marinios IPTV';
const BRAND_NAME = 'Marinios IPTV';

// Shown on the Terms, Privacy and Refund pages. Change it when the wording of any of them changes.
export const LEGAL_LAST_UPDATED = 'December 24, 2026';

// Real pixel size of public/img/structer.png. Update both if the image is replaced.
export const SHARE_IMAGE = {
  url: `https://${DOMAIN}/img/structer.png`,
  width: 1536,
  height: 1024,
};

// `path` is the page's own route, for example '/about'. It sets the canonical URL and og:url.
// The root layout adds the brand to the title, so pass only the page name.
export const generateSEOMetadata = (pageName: string, path: `/${string}`, description?: string): Metadata => {
  const url = `https://${DOMAIN}${path}`;
  const title = `${pageName} | ${BRAND_NAME}`;
  const summary = description || `${pageName} for ${BRAND_NAME}.`;
  const images = [{ ...SHARE_IMAGE, alt: title }];

  return {
    title: pageName,
    description: summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: summary,
      url,
      siteName: BRAND_NAME,
      locale: 'en_US',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: summary,
      images: [SHARE_IMAGE.url],
    },
  };
};

export const CONSTANTS = {
  DOMAIN,
  FOCUS_KEYWORD,
  BRAND_NAME,
};
