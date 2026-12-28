import { test } from "node:test";
import assert from "node:assert/strict";
import { total } from "../src/cart.js";

const lines = [{ name: "mug", price: 1250, count: 2 }];

test("adds up a cart", () => {
  assert.deepEqual(total({ lines, country: "ES", vat: 21 }), { before: 2500, discount: 0, net: 2500, shipping: 490, tax: 525, total: 3515 });
});

test("takes the discount off before the vat", () => {
  assert.equal(total({ lines, code: "WELCOME10", country: "ES", vat: 21 }).tax, 473);
});
