'use client';

import { useState } from 'react';
import { FadeIn } from '../components/AnimatedSection';
import { CONSTANTS } from '@/lib/seo';
import { EMAIL_AVAILABLE, EMAIL_DOMAIN, whatsappUrl } from '@/lib/contact';
import { 
  Mail, 
  User, 
  MessageSquare, 
  Send, 
  AlertCircle,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Headphones,
  Zap,
  ShieldCheck,
  LifeBuoy
} from 'lucide-react';
import Link from 'next/link';

const SUBJECTS = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'setup', label: 'Setup Assistance' },
  { value: 'pricing', label: 'Pricing Questions' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'billing', label: 'Billing & Payments' },
  { value: 'feedback', label: 'Feedback & Suggestions' },
];

const LIMITS = { name: 80, email: 120, message: 1000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormData = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!SUBJECTS.some((s) => s.value === data.subject)) errors.subject = 'Please select a subject.';
  if (!data.message.trim()) errors.message = 'Please write your message.';
  return errors;
}

function buildContactMessage(data: FormData): string {
  const subject = SUBJECTS.find((s) => s.value === data.subject)?.label;
  return [
    `Hello, I am contacting ${CONSTANTS.BRAND_NAME} support.`,
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Subject: ${subject}`,
    `Message: ${data.message.trim()}`,
  ].join('\n');
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-sm text-red-400">
      <AlertCircle className="w-4 h-4 flex-shrink-0" />
      {message}
    </p>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  // The WhatsApp link for the last valid submission. Cleared when the form is edited.
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
    setPreparedUrl(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (preparedUrl) return;

    const nextErrors = validate(formData);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const url = whatsappUrl(buildContactMessage(formData));
    window.open(url, '_blank', 'noopener,noreferrer');
    setPreparedUrl(url);
  };

  const fieldProps = (field: keyof FormData) => ({
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-16">
      {/* Hero Section */}
      <section className="relative px-6 pb-16 md:pb-24 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-400/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <FadeIn>
            <div className="inline-flex items-center gap-2 bg-yellow-400/10 backdrop-blur-sm px-4 py-2 rounded-full border border-yellow-400/20 mb-6">
              <Mail className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-400 font-bold text-sm uppercase tracking-wider">Get in Touch</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase mb-6">
              Contact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-600">
                {CONSTANTS.FOCUS_KEYWORD}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              Have questions about our IPTV service? Need help with setup? Our support team is here to help you 24/7.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <FadeIn>
              <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2">Send us a Message</h2>
                <p className="text-white/50 text-sm mb-4">Fill out the form below to prepare a WhatsApp message to our team.</p>
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-yellow-400/30 bg-yellow-400/10 p-4">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 text-yellow-400" />
                  <p className="text-sm text-white/70">
                    Online message sending is currently unavailable on this website. The button below opens WhatsApp with your message filled in, and we only receive it after you press Send there. The link passes through support-tv.online, as explained in our{' '}
                    <Link href="/privacy#whatsapp" className="text-yellow-400 underline">Privacy Policy</Link>.
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">
                      Full Name <span className="text-yellow-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        maxLength={LIMITS.name}
                        {...fieldProps('name')}
                        className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all outline-none"
                        placeholder="John Doe"
                      />
                    </div>
                    <FieldError id="name-error" message={errors.name} />
                  </div>
                  
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white/70 mb-2">
                      Email Address <span className="text-yellow-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        maxLength={LIMITS.email}
                        {...fieldProps('email')}
                        className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all outline-none"
                        placeholder="john@example.com"
                      />
                    </div>
                    <FieldError id="email-error" message={errors.email} />
                  </div>
                  
                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-white/70 mb-2">
                      Subject <span className="text-yellow-400">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        {...fieldProps('subject')}
                        className="w-full pl-12 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all outline-none appearance-none"
                      >
                        <option value="" className="bg-slate-900">Select a subject...</option>
                        {SUBJECTS.map((subject) => (
                          <option key={subject.value} value={subject.value} className="bg-slate-900">
                            {subject.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <FieldError id="subject-error" message={errors.subject} />
                  </div>
                  
                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white/70 mb-2">
                      Message <span className="text-yellow-400">*</span>
                    </label>
                    <div className="relative">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        maxLength={LIMITS.message}
                        {...fieldProps('message')}
                        rows={5}
                        className="w-full pl-4 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-yellow-400/50 focus:ring-2 focus:ring-yellow-400/20 transition-all outline-none resize-none"
                        placeholder="Write your message here..."
                      />
                    </div>
                    <FieldError id="message-error" message={errors.message} />
                  </div>
                  
                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={Boolean(preparedUrl)}
                    className={`w-full py-4 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-slate-950 font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 ${
                      preparedUrl
                        ? 'opacity-70 cursor-not-allowed'
                        : 'hover:from-yellow-400 hover:to-yellow-500 hover:scale-[1.02] shadow-[0_0_30px_rgba(250,204,21,0.2)]'
                    }`}
                  >
                    <Send className="w-5 h-5" />
                    Continue on WhatsApp
                  </button>

                  <div role="status">
                    {preparedUrl && (
                      <div className="rounded-xl border border-yellow-400/30 bg-white/5 p-4 text-sm text-white/70">
                        <p className="font-bold text-white">Your message has not been sent yet.</p>
                        <p className="mt-1">Press Send in the WhatsApp tab that opened.</p>
                        <p className="mt-1">
                          No tab opened?{' '}
                          <a href={preparedUrl} target="_blank" rel="noopener noreferrer nofollow" className="text-yellow-400 underline">
                            Open WhatsApp
                          </a>
                        </p>
                      </div>
                    )}
                  </div>
                </form>
              </div>
            </FadeIn>
          </div>
          
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <FadeIn>
              <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
                <h3 className="text-xl font-black text-white mb-6">Contact Information</h3>
                
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider font-bold">Email</p>
                    {EMAIL_AVAILABLE ? (
                      <a href={`mailto:support@${EMAIL_DOMAIN}`} className="text-white hover:text-yellow-400 transition-colors text-sm">
                        support@{EMAIL_DOMAIN}
                      </a>
                    ) : (
                      <p className="text-white text-sm">Temporarily unavailable</p>
                    )}
                  </div>
                </div>
                
                {/* Live Chat */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider font-bold">WhatsApp Chat</p>
                    <p className="text-white text-sm">Available 24/7</p>
                    <a
                      href={whatsappUrl('Hello, I have a question.')}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-block text-yellow-400 text-sm hover:text-yellow-300 transition-colors font-medium mt-1"
                    >
                      Start Chat
                    </a>
                  </div>
                </div>
                
                {/* Response Time */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider font-bold">Response Time</p>
                    <p className="text-white text-sm">Within 24 hours</p>
                  </div>
                </div>
                
                {/* Trust Badges */}
                <div className="pt-6 border-t border-white/10">
                  <p className="text-white/40 text-xs uppercase tracking-wider font-bold mb-4">Support</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <Headphones className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                      <p className="text-white/50 text-[10px] uppercase font-bold">24/7 Support</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <LifeBuoy className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                      <p className="text-white/50 text-[10px] uppercase font-bold">Setup Help</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <Zap className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                      <p className="text-white/50 text-[10px] uppercase font-bold">Reply Within 24h</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3 text-center">
                      <MessageSquare className="w-5 h-5 text-yellow-400 mx-auto mb-1" />
                      <p className="text-white/50 text-[10px] uppercase font-bold">WhatsApp Chat</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <FadeIn>
          <div className="bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-400/10 border border-yellow-400/20 rounded-3xl p-8 md:p-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center mx-auto mb-3">
                  <LifeBuoy className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-white font-bold text-sm">24/7 Support</h4>
                <p className="text-white/40 text-xs">Always here to help</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center mx-auto mb-3">
                  <Zap className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-white font-bold text-sm">Response Time</h4>
                <p className="text-white/40 text-xs">Within 24 hours</p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-white font-bold text-sm">Your Data</h4>
                <p className="text-white/40 text-xs">See our <Link href="/privacy" className="underline hover:text-yellow-400">Privacy Policy</Link></p>
              </div>
              <div>
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center mx-auto mb-3">
                  <MessageSquare className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-white font-bold text-sm">WhatsApp</h4>
                <p className="text-white/40 text-xs">Orders and support in one chat</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <FadeIn className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 uppercase tracking-tight">
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
              Questions
            </span>
          </h2>
          <p className="text-white/60 text-lg">Quick answers to common questions</p>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              q: "How do I contact support?",
              a: "You can reach us on WhatsApp, either with the Start Chat link or with the form above."
            },
            {
              q: "How long does it take to get a response?",
              a: "Our support team typically responds within 24 hours. For urgent issues, we recommend messaging us on WhatsApp."
            },
            {
              q: "Do you offer technical support?",
              a: "Yes, we provide full technical support for all our services. Our team can help with setup, troubleshooting, and any technical questions."
            },
            {
              q: "Is there a phone number I can call?",
              a: "No phone number is currently listed. Please contact us on WhatsApp."
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-yellow-400/30 transition-all">
              <h4 className="text-white font-bold text-sm mb-2">{faq.q}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}