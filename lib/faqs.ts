// Questions shown on the pages. The FAQ JSON-LD is built from the same lists, so the two always match.
import { CONSTANTS } from './seo';
import { PREPAID_SUMMARY, REFUND_SUMMARY } from './plans';

export type Faq = { q: string; a: string };

const BRAND = CONSTANTS.BRAND_NAME;

export const HOME_FAQS: Faq[] = [
  {
    q: `What devices are supported by ${BRAND}?`,
    a: `${BRAND} works on Smart TVs (Samsung, LG), Android boxes, Apple TV, Firestick, MAG boxes, smartphones, and PC or Mac.`,
  },
  {
    q: `Can I use my ${BRAND} subscription on multiple devices?`,
    a: 'Yes. Every plan can be ordered for 1, 2 or 3 devices watching at the same time. The pricing section shows the price for each.',
  },
  {
    q: `What internet speed is required for ${BRAND} streaming?`,
    a: 'We recommend at least 15 Mbps for HD and 30 Mbps for 4K. A wired ethernet connection gives the most stable result.',
  },
  {
    q: `Is there a contract or cancellation fee with ${BRAND}?`,
    a: `No. ${PREPAID_SUMMARY}`,
  },
  {
    q: `Does ${BRAND} offer a free trial?`,
    a: `No, there is no free trial. ${REFUND_SUMMARY}`,
  },
  {
    q: `How do I order and activate ${BRAND}?`,
    a: 'Choose a plan and send the prepared order message on WhatsApp. We confirm payment with you there and then send your login details and setup instructions.',
  },
  {
    q: `Do you offer international channels with ${BRAND}?`,
    a: `Yes. ${BRAND} includes local, regional and international channels. Ask us on WhatsApp about a specific country before you order.`,
  },
];

export const PRICING_FAQS: Faq[] = [
  {
    q: `How do I pay for ${BRAND}?`,
    a: 'There is no checkout on this website. Your order opens in WhatsApp, where we confirm the total and the payment options available to you.',
  },
  {
    q: 'Can I change my plan later?',
    a: 'Message us on WhatsApp and we will tell you which options are available for your plan.',
  },
  {
    q: 'Is there any contract or cancellation fee?',
    a: `No. ${PREPAID_SUMMARY}`,
  },
  {
    q: 'What happens after my subscription expires?',
    a: 'Access ends on the last day you paid for. We do not charge you again. To continue, place a new order.',
  },
  {
    q: 'Can I get a refund?',
    a: REFUND_SUMMARY,
  },
];

export const faqSchema = (faqs: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});
