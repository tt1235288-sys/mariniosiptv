import { CONSTANTS, LEGAL_LAST_UPDATED, generateSEOMetadata } from '@/lib/seo';
import { CookieSettingsButton } from '../components/AnalyticsConsent';
import Link from 'next/link';
import EmailContact from '../components/EmailContact';
import { ShieldCheck, Lock, Eye, Database, Mail, FileText, CheckCircle, AlertCircle, Server, Cookie, Users } from 'lucide-react';

export const metadata = generateSEOMetadata('Privacy Policy', '/privacy', 'How Marinios IPTV collects, uses and protects personal information.');

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-400/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-400/20 mb-6">
            <ShieldCheck className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">Your Privacy Matters</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Policy</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            At {CONSTANTS.BRAND_NAME}, we take your privacy seriously. Learn how we collect, use, and protect your information.
          </p>
          <p className="text-sm text-white/40 mt-4">
            Last Updated: {LEGAL_LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        
        {/* Info Box */}
        <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-2xl p-6 mb-10">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-yellow-400/20 flex items-center justify-center">
                <Lock className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
            <div>
              <p className="text-white/80 text-sm leading-relaxed">
                <strong className="text-yellow-400">Our Commitment:</strong> We are committed to protecting your personal information and being transparent about how we handle your data.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-invert prose-yellow max-w-none">
          
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            When you use {CONSTANTS.FOCUS_KEYWORD}, we may collect the following types of information:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "What you send us on WhatsApp: your phone number, WhatsApp profile name and messages",
              "Your order: the plan, duration, number of devices and price in the order message",
              "Details you type into our contact form: name, email address, subject and message. They reach us only if you press Send in WhatsApp",
              "Technical data that web servers normally receive, such as your IP address and browser type",
              "Usage data from Google Analytics, only if you accept analytics cookies"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 my-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-yellow-400" />
                </div>
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed">
                  <strong className="text-yellow-400">What this website does not do:</strong> It has no user accounts and no checkout,
                  it does not ask for payment card details, and we do not sell your personal information.
                </p>
              </div>
            </div>
          </div>

          <h3 id="whatsapp" className="text-xl md:text-2xl font-bold text-white mt-8 mb-4">WhatsApp and support-tv.online</h3>
          <p className="text-white/70 leading-relaxed mb-4">
            Our order buttons, chat widget, support links and contact form all lead to WhatsApp. When you use one:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Your browser first opens support-tv.online, a separate address that forwards you to WhatsApp.",
              "The prepared message is part of that link, so support-tv.online receives it, together with your IP address and browser type, before you press Send. A message from the contact form includes your name and email address.",
              "support-tv.online then opens WhatsApp (wa.me) with the same message filled in.",
              "WhatsApp is run by Meta, which handles your data under its own privacy policy. We receive your message only after you press Send."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-white/70 leading-relaxed mb-6">
            Please do not put card numbers or passwords in these messages.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            We use the information we collect for the following purposes:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "To confirm your order and payment, and to send your login details",
              "To answer your questions and give support",
              "To handle refund requests",
              "To understand how the website is used, if you accepted analytics cookies",
              "To detect and prevent fraud or unauthorized access"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">3. Data Security</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            This website is served over HTTPS, which encrypts the connection between your browser and our site. No website or
            messaging service can be guaranteed completely secure, so please share only what we need to help you.
          </p>

          <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6 my-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Server className="w-5 h-5 text-green-400" />
                </div>
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed">
                  <strong className="text-green-400">Our Guarantee:</strong> We never sell your personal information to third parties. 
                  Your trust is our most valuable asset.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">4. Cookies and Tracking Technologies</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            We use Google Analytics to see how visitors use this website. It is off by default. It loads, and sets its cookies
            (names starting with _ga), only after you choose Accept in our cookie notice. If you choose Decline, it does not load.
          </p>
          <p className="text-white/70 leading-relaxed mb-6">
            We save your choice in your browser&apos;s local storage. You can change it at any time in{' '}
            <CookieSettingsButton className="text-yellow-400 underline cursor-pointer" />, also linked at the bottom of every page.
            If you withdraw consent, we stop loading Google Analytics and delete its cookies for this site from your browser.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">5. Third-Party Services</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            These services can receive data when you use this website. Each has its own privacy terms:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Our hosting provider, which serves the pages and receives your IP address",
              "support-tv.online and WhatsApp (Meta), when you use an order, chat or contact link",
              "Google Analytics, only if you accept analytics cookies",
              "jsDelivr, a content delivery network that supplies the map on our home page and receives your IP address",
              "The payment service you agree on with us on WhatsApp, if you place an order"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">6. Your Rights</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            Depending on your location, you may have the following rights regarding your personal information:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Access: Request a copy of your personal information",
              "Correction: Request correction of inaccurate information",
              "Deletion: Request deletion of your personal information",
              "Restriction: Request restriction of processing",
              "Portability: Request transfer of your data to another service",
              "Withdraw consent: Turn analytics cookies off at any time"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">7. Data Retention</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            We keep your messages and order details for as long as your plan is active or as needed to provide support.
            After that, we may keep some information for legal compliance, fraud prevention and record-keeping.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">8. Children&apos;s Privacy</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from minors. 
            If you believe a minor has provided us with personal information, please contact us immediately.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">9. Changes to This Privacy Policy</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy 
            on this page and updating the &quot;Last Updated&quot; date. We encourage you to review this policy periodically.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">10. Contact Us</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center gap-3 text-white/70">
              <Mail className="w-4 h-4 text-yellow-400" />
              <span>Email: <EmailContact user="privacy" topic="Privacy policy" /></span>
            </li>
          </ul>
        </div>

        {/* Back to Home Link */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors">
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}