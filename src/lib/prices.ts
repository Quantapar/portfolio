import type { Price } from "../data/pages.types";
import { pricing } from "../data/profile";

/** Prices as the hire, service and guide pages write them. */

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: pricing.currency, maximumFractionDigits: 0 });
const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const formatUsd = (amount: number) => usd.format(amount);
export const formatInr = (amount: number) => inr.format(amount);

/** "From $1,500 a month (about 10 hours a week)", or without the note where space is short. */
export function priceLabel(price: Price, { short = false } = {}) {
  const per = price.per === "month" ? " a month" : "";
  const note = price.note && !short ? ` (${price.note})` : "";
  return `From ${formatUsd(price.from)}${per}${note}`;
}

export const hourlyLabel = `${formatUsd(pricing.hourly.min)} to ${formatUsd(pricing.hourly.max)} an hour`;
