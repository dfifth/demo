import { test } from "node:test";
import assert from "node:assert/strict";
import { discountOf } from "../src/discount.js";

test("a percentage", () => assert.equal(discountOf("WELCOME10", 2500), 250));
test("only from an amount on", () => {
  assert.equal(discountOf("SUMMER25", 4999), 0);
  assert.equal(discountOf("SUMMER25", 5000), 1250);
});
test("an unknown code takes nothing off", () => assert.equal(discountOf("NOPE", 2500), 0));

test("discount never exceeds goods cost", () => {
  // code FIVE gives 500 cents discount
  // cart worth 300 cents should not go negative
  assert.equal(discountOf("FIVE", 300), 300);
});
