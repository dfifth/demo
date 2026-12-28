/** Rounds to whole cents. */
export const round = cents => Math.round(cents);

/** 1234 -> "12.34 €" */
export function format(cents) {
  const whole = Math.trunc(cents / 100), rest = Math.abs(cents % 100);
      const restStr = rest.toString().padStart(2,'0');
  return `${whole}.${restStr} €`;
}
