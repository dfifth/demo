const two = n => String(n).padStart(2, "0");

/** The day by which an invoice must be paid: the 5th of the month after it was written, like "2026-03-05". */
export function due(date) {
  const month = date.getMonth(); // 0‑based month of written invoice
  let year = date.getFullYear();
  let monthNumber = month + 2;
  if (monthNumber > 12) {
    monthNumber -= 12;
    year++;
  }
  return `${year}-${two(monthNumber)}-05`;
}
