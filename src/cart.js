import { round } from "./money.js";
import { discountOf } from "./discount.js";
import { shippingOf } from "./shipping.js";

/** What the goods cost without vat, in cents. */
export const goods = lines => lines.reduce((sum, line) => sum + line.price * line.count, 0);

/** Adds up a cart. The vat is a percentage, like 21. */
export function total({ lines, code, country, vat }) {
  const before = goods(lines);
  const discount = discountOf(code, before);
  const net = before - discount;
  const shipping = shippingOf(country, net);
  const tax = round((net * vat) / 100);
  return { before, discount, net, shipping, tax, total: net + shipping + tax };
}
