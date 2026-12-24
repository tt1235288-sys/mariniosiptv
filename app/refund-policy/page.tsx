import { CONSTANTS, LEGAL_LAST_UPDATED, generateSEOMetadata } from '@/lib/seo';
import { PREPAID_SUMMARY, REFUND_WINDOW_DAYS } from '@/lib/plans';
import Link from 'next/link';
import EmailContact from '../components/EmailContact';
import { 
  RotateCcw, 
  ShieldCheck, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  HelpCircle, 
  CreditCard, 
  XCircle, 
  Mail, 
  RefreshCw 
} from 'lucide-react';

export const metadata = generateSEOMetadata('Refund Policy', '/refund-policy', 'Refund eligibility and how to request a refund from Marinios IPTV.');

export default function RefundPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-400/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-400/20 mb-6">
            <RotateCcw className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">Billing & Refunds</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
            Refund <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Policy</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            How billing works at {CONSTANTS.BRAND_NAME}, which refund requests qualify and how to make one.
          </p>
          <p className="text-sm text-white/40 mt-4">
            Last Updated: {LEGAL_LAST_UPDATED}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 py-16">
        
        {/* Highlight Guarantee Box */}
        <div className="bg-yellow-400/5 border border-yellow-400/20 rounded-2xl p-6 mb-10">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-lg bg-yellow-400/20 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-yellow-400" />
              </div>
            </div>
            <div>
              <p className="text-white/80 text-sm leading-relaxed">
                <strong className="text-yellow-400">In short:</strong> {PREPAID_SUMMARY} You can request a refund within {REFUND_WINDOW_DAYS} days of purchase, and section 2 lists the conditions.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-invert prose-yellow max-w-none">
          
          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">1. Overview</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            This policy applies to every {CONSTANTS.FOCUS_KEYWORD} plan. Before requesting a refund, please contact our support team so we can try to resolve any technical or setup problem.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">2. Eligibility for a Refund</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            You may be eligible for a full or partial refund if you ask within {REFUND_WINDOW_DAYS} days of your purchase date and at least one of these applies:
          </p>
          <ul className="space-y-3 mb-6">
            {[

              "Our support team was unable to resolve severe technical issues preventing you from accessing the service.",
              "You were double-charged due to a payment processing or billing error.",
              "The service remained completely inaccessible for an extended period due to server downtime on our end."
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
                  <Clock className="w-5 h-5 text-yellow-400" />
                </div>
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed">
                  <strong className="text-yellow-400">{REFUND_WINDOW_DAYS}-Day Window:</strong> We do not refund requests made more than {REFUND_WINDOW_DAYS} days after the purchase date. Please test your setup during the first week.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">3. Non-Refundable Scenarios</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            Refunds will <strong>not</strong> be granted under the following circumstances:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              `More than ${REFUND_WINDOW_DAYS} days have passed since your purchase date.`,
              "Your internet connection speed, ISP throttling, or local network hardware is causing buffering or streaming delays.",
              "You decided to cancel simply because you changed your mind or no longer wish to use the service.",
              "Violations of our Terms of Service resulted in account suspension or termination.",
              "Third-party app or device incompatibility that was not checked with us before purchasing."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">4. Prepaid Plans & Renewals</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            {PREPAID_SUMMARY} When your plan ends, access stops and you are not charged again, so there is nothing to cancel. To continue, place a new order.
          </p>

          <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-6 my-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                  <AlertCircle className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div>
                <p className="text-white/70 text-sm leading-relaxed">
                  <strong className="text-amber-400">Note on Chargebacks:</strong> Please contact our support team directly to resolve any dispute. Opening a bank chargeback without contacting us first may result in permanent suspension of your account and blacklisting.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">5. How to Request a Refund</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            To submit a refund request, follow these steps:
          </p>
          <ul className="space-y-3 mb-6">
            {[
              "Contact our support team using the details below.",
              "Tell us which plan you bought, your purchase date and the WhatsApp number you ordered from.",
              "Provide a detailed description of the issue you encountered and steps you took to resolve it."
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-white/70">
                <CheckCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">6. Processing Time</h2>
          <p className="text-white/70 leading-relaxed mb-6">
            Once approved, refunds are processed back to the original payment method. Depending on your financial institution, it usually takes <strong>5 to 10 business days</strong> for the funds to reflect in your account.
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-white mt-8 mb-4">7. Contact Support</h2>
          <p className="text-white/70 leading-relaxed mb-4">
            If you have questions about our Refund Policy or need technical support, please get in touch:
          </p>
          <ul className="space-y-2 mb-8">
            <li className="flex items-center gap-3 text-white/70">
              <Mail className="w-4 h-4 text-yellow-400" />
              <span>Email: <EmailContact user="support" topic="Refund policy" /></span>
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