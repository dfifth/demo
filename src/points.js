// what a customer gets back on an order, in points. a point is worth one cent.

/** `net` is what was paid without the vat, in cents. `year` is what the person bought in the last twelve months, in cents. */
export function points(net, year = 0, birthday = false) {
  if (net < 1000) return 0;
  let rate = 1;
  if (year >= 50000) rate = 2;
  if (year >= 200000) rate = 3;
  const base = Math.floor(net / 100) * rate;
  return birthday ? Math.min(base * 2, 500) : base;
}
