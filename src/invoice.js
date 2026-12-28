import { format } from "./money.js";
import { total } from "./cart.js";

/** The invoice as plain text. */
export function invoice(cart) {
  const sum = total(cart);
  const lines = cart.lines.map(line => `${line.count} x ${line.name}: ${format(line.price * line.count)}`);
  if (sum.discount) lines.push(`discount ${cart.code}: -${format(sum.discount)}`);
  lines.push(`shipping: ${format(sum.shipping)}`, `vat ${cart.vat}%: ${format(sum.tax)}`, `total: ${format(sum.total)}`);
  return lines.join("\n");
}
