import Link from "next/link";
import Image from "next/image";
import { CONSTANTS } from "@/lib/seo";
import { CHANNEL_COUNT, VOD_COUNT } from "@/lib/plans";
import { CookieSettingsButton } from "./AnalyticsConsent";

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-white/70 py-16 px-6 lg:px-12 border-t border-white/10 overflow-hidden min-h-[380px]">
      {/* Decorative gradient divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Section with Distinct Logo Alt/Label */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-3 mb-5 group inline-flex"
              aria-label={`${CONSTANTS.BRAND_NAME} Back to Top`}
            >
              <div className="w-auto h-12 flex items-center group-hover:scale-105 transition-transform">
                <Image
                  src="/img/iptv-logo.webp"
                  alt={`${CONSTANTS.BRAND_NAME} Footer Navigation Logo`}
                  width={180}
                  height={48}
                  className="object-contain h-full w-auto"
                  priority
                />
              </div>
            </Link>

            <p className="text-sm text-white/50 max-w-md leading-relaxed">
              Prepaid streaming plans from{" "}
              <span className="font-bold text-yellow-400/80">{CONSTANTS.FOCUS_KEYWORD}</span>. 
              {CHANNEL_COUNT} live channels and {VOD_COUNT} movies and series in up to 4K.
            </p>
          </div>

          {/* Pages Navigation (Unique Anchor Texts) */}
          <div>
            <p className="text-white font-bold mb-5 tracking-wide uppercase text-sm">
              Pages
            </p>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="text-white/50 hover:text-yellow-400 transition-colors">Home Page</Link></li>
              <li><Link href="/pricing" className="text-white/50 hover:text-yellow-400 transition-colors">Subscription Plans</Link></li>
              <li><Link href="/setup" className="text-white/50 hover:text-yellow-400 transition-colors">Installation Guide</Link></li>
              <li><Link href="/blog" className="text-white/50 hover:text-yellow-400 transition-colors">Latest News & Articles</Link></li>
              <li><Link href="/contact" className="text-white/50 hover:text-yellow-400 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Legal Navigation */}
          <div>
            <p className="text-white font-bold mb-5 tracking-wide uppercase text-sm">
              Legal
            </p>
            <ul className="space-y-3 text-sm">
              <li><Link href="/terms" className="text-white/50 hover:text-yellow-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-white/50 hover:text-yellow-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/about" className="text-white/50 hover:text-yellow-400 transition-colors">About Us</Link></li>
              <li><Link href="/refund-policy" className="text-white/50 hover:text-yellow-400 transition-colors">Refund Policy</Link></li>
              <li><Link href="/dmca" className="text-white/50 hover:text-yellow-400 transition-colors">DMCA Policy</Link></li>
              <li><CookieSettingsButton className="text-white/50 hover:text-yellow-400 transition-colors cursor-pointer" /></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} {CONSTANTS.BRAND_NAME}. All rights reserved.
        </p>

        <p className="text-xs text-white/40">Orders and payment options are confirmed on WhatsApp.</p>
      </div>
    </footer>
  );
}