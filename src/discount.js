import { round } from "./money.js";

const CODES = {
  WELCOME10: { percent: 10 },
  SUMMER25: { percent: 25, from: 5000 },
  FIVE: { cents: 500 },
};

/** How many cents a discount code takes off. An unknown code takes nothing off. */
export function discountOf(code, cents) {
  const normalized = code ? code.trim().toUpperCase() : "";
  const rule = CODES[normalized];
  if (!rule || (rule.from && cents < rule.from)) return 0;
  return rule.percent ? round((cents * rule.percent) / 100) : rule.cents;
}
