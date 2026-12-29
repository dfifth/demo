const two = n => String(n).padStart(2, "0");

/** The day by which an invoice must be paid: the 5th of the month after it was written, like "2026-03-05". */
export function due(date) {
  return `${date.getFullYear()}-${two(date.getMonth() + 2)}-05`;
}
