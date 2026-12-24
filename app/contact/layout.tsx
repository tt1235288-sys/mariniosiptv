import { generateSEOMetadata } from '@/lib/seo';

export const metadata = generateSEOMetadata(
  'Contact Us',
  '/contact',
  'Contact Marinios IPTV on WhatsApp with questions about plans, setup or support.',
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
