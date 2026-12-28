// The catalog: every plan name, price and content figure shown on the site comes from here.
// Pages, tables, blog posts, JSON-LD and the WhatsApp order message all read it.
import { CONSTANTS } from './seo';

export const CURRENCY = 'USD';

export const DEVICE_OPTIONS = [1, 2, 3] as const;
export type DeviceCount = (typeof DEVICE_OPTIONS)[number];

export const DEVICE_LABELS: Record<DeviceCount, string> = {
  1: '1 Device',
  2: '2 Devices (Dual)',
  3: '3 Devices',
};

// One prepaid payment per plan. Plan names describe the duration, not the device count.
export const PLANS = {
  3: { name: 'Starter', prices: { 1: 27.99, 2: 44.99, 3: 59.99 } },
  6: { name: 'Value', prices: { 1: 42.99, 2: 71.99, 3: 94.99 } },
  12: { name: 'Ultimate', prices: { 1: 59.99, 2: 99.99, 3: 134.99 } },
} as const;
export type PlanMonths = keyof typeof PLANS;
export const PLAN_MONTHS: readonly PlanMonths[] = [3, 6, 12];

export const CHANNEL_COUNT = '15,000+';
export const VOD_COUNT = '60,000+';

export const REFUND_WINDOW_DAYS = 7;

const usd = (amount: number) => `$${amount.toFixed(2)}`;

/** Plan price, for example "$59.99". */
export const price = (months: PlanMonths, devices: DeviceCount) => usd(PLANS[months].prices[devices]);

/** Plan price divided by its months, for example "$5.00". Not a price anyone is billed. */
export const pricePerMonth = (months: PlanMonths, devices: DeviceCount) =>
  usd(PLANS[months].prices[devices] / months);

/** Cheapest plan, for "from $27.99" copy. */
export const LOWEST_PRICE = price(3, 1);

/** 12-month prices from 1 to 3 devices, for example "$59.99-$134.99". */
export const YEAR_RANGE = `${price(12, 1)}-${price(12, 3)}`;
export const YEAR_PER_MONTH_RANGE = `${pricePerMonth(12, 1)}-${pricePerMonth(12, 3)}`;

/**
 * What another service costs minus our 12-month plan, in whole dollars, from the smallest to the
 * largest difference. `per` says whether the amounts given are for a year or a month.
 */
export function savings(otherLow: number, otherHigh: number, per: 'year' | 'month'): string {
  const { prices } = PLANS[12];
  const periods = per === 'year' ? 1 : 12;
  const low = Math.floor(otherLow - prices[3] / periods);
  const high = Math.floor(otherHigh - prices[1] / periods);
  return `$${low.toLocaleString('en-US')}-$${high.toLocaleString('en-US')}`;
}
export const yearlySavings = (otherLow: number, otherHigh: number) => savings(otherLow, otherHigh, 'year');

/** Largest saving, in percent, of one 12-month plan over four 3-month plans. */
export const YEAR_SAVING_PERCENT = Math.max(
  ...DEVICE_OPTIONS.map((d) => Math.floor((1 - PLANS[12].prices[d] / (PLANS[3].prices[d] * 4)) * 100)),
);

export const SITE_DESCRIPTION = `${CHANNEL_COUNT} live channels and ${VOD_COUNT} movies and series in up to 4K. Prepaid 3, 6 and 12-month plans for 1 to 3 devices, from ${LOWEST_PRICE}.`;

export const REFUND_SUMMARY = `You can request a refund within ${REFUND_WINDOW_DAYS} days of purchase. Our Refund Policy lists which requests qualify.`;
export const PREPAID_SUMMARY =
  'All plans are prepaid with one payment. Nothing renews automatically, and there is no contract or cancellation fee.';

/** schema.org offers for every plan and device count. */
export function catalogOffers(url: string) {
  return PLAN_MONTHS.flatMap((months) =>
    DEVICE_OPTIONS.map((devices) => ({
      '@type': 'Offer',
      name: `${PLANS[months].name} Plan - ${months} Months, ${DEVICE_LABELS[devices]}`,
      price: PLANS[months].prices[devices].toFixed(2),
      priceCurrency: CURRENCY,
      availability: 'https://schema.org/OnlineOnly',
      url,
    })),
  );
}

export function buildOrderMessage(months: PlanMonths, devices: DeviceCount): string {
  const plan = PLANS[months];
  if (!plan || typeof plan.prices[devices] !== 'number') {
    throw new Error(`Unknown plan selection: ${months} months, ${devices} devices`);
  }

  return [
    `Hello, I would like to order a ${CONSTANTS.BRAND_NAME} subscription.`,
    `Plan: ${plan.name}`,
    `Duration: ${months} months`,
    `Devices: ${devices}`,
    `Price shown: ${price(months, devices)} ${CURRENCY}`,
  ].join('\n');
}
