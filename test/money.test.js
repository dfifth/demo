import { test } from "node:test";
import { cash } from "../src/money.js";
import assert from "node:assert/strict";
import { format } from "../src/money.js";

test("format positive amounts", () => {
  assert.equal(format(2500), "25.00 €");
  assert.equal(format(405), "4.05 €");
});

test("format negative amounts", () => {
  assert.equal(format(-500), "-5.00 €");
  assert.equal(format(-405), "-4.05 €");
});

// import cash moved to top

test("cash rounds to nearest 5 cents", () => {
  assert.equal(cash(1232), 1230); // 12.32 € -> 12.30 €
  assert.equal(cash(1233), 1235); // 12.33 € -> 12.35 €
  assert.equal(cash(1229), 1230); // 12.29 € -> 12.30 €
  assert.equal(cash(1227), 1225); // 12.27 € -> 12.25 €
  // negative amounts
  assert.equal(cash(-1232), -1230); // -12.32 € -> -12.30 €
  assert.equal(cash(-1233), -1235); // -12.33 € -> -12.35 €
});
