/** Rounds to whole cents. */
export const round = cents => Math.round(cents);

/** Round to nearest 5 cents (cash). */
export function cash(cents) {
  return Math.round(cents / 5) * 5;
}

/** 1234 -> "12.34 €" */
/** 1234 -> "12.34 €" */
export function format(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  const whole = Math.trunc(abs / 100);
  const rest = abs % 100;
  const restStr = rest.toString().padStart(2, "0");
  return `${sign}${whole}.${restStr} €`;
}

