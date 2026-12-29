const PRICES = { ES: 490, PT: 690, FR: 890, DE: 890 };
const FREE_FROM = 6000;

/** What shipping costs in cents. From 60 € on it is free. */
export function shippingOf(country, cents) {
  // Italy shipping rules: we don't ship to Italy at all
if (country === "IT") {
    throw new Error(`we don't ship to ${country}`);
  }
  if (cents >= FREE_FROM) return 0;
  const price = PRICES[country];
  if (price === undefined) throw new Error(`we don't ship to ${country}`);
  return price;
}
