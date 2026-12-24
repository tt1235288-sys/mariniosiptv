// Plan names and prices. The pricing cards and the WhatsApp order message both read from here,
// so the price a customer sees is the price in the message.
import { CONSTANTS } from './seo';

export const CURRENCY = 'USD';

export const DEVICE_OPTIONS = [1, 2, 3] as const;
export type DeviceCount = (typeof DEVICE_OPTIONS)[number];

export const PLANS = {
3: { name: 'Starter', prices: { 1: 28, 2: 45, 3: 59 } },
6: { name: 'Value', prices: { 1: 43, 2: 72, 3: 95 } },
12: { name: 'Ultimate', prices: { 1: 59, 2: 99, 3: 135 } },
} as const;
export type PlanMonths = keyof typeof PLANS;

export function buildOrderMessage(months: PlanMonths, devices: DeviceCount): string {
  const plan = PLANS[months];
  const price = plan?.prices[devices];
  if (!plan || typeof price !== 'number') {
    throw new Error(`Unknown plan selection: ${months} months, ${devices} devices`);
  }

  return [
    `Hello, I would like to order a ${CONSTANTS.BRAND_NAME} subscription.`,
    `Plan: ${plan.name}`,
    `Duration: ${months} months`,
    `Devices: ${devices}`,
    `Price shown: $${price} ${CURRENCY}`,
  ].join('\n');
}
