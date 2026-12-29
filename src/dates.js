const two = n => String(n).padStart(2, "0");

/** The day by which an invoice must be paid: the 5th of the month after it was written, like "2026-03-05". */
export function due(date) {
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  let nextMonth = month + 1;
  let nextYear = year;
  if (nextMonth === 13) {
    nextMonth = 1;
    nextYear += 1;
  }
  return `${nextYear}-${two(nextMonth)}-05`;
}
