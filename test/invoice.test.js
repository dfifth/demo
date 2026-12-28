import { test } from "node:test";
import assert from "node:assert/strict";
import { invoice } from "../src/invoice.js";

test("writes the invoice", () => {
  const text = invoice({ lines: [{ name: "mug", price: 1250, count: 2 }], country: "ES", vat: 21 });
  assert.equal(text, "2 x mug: 25.00 €\nshipping: 4.90 €\nvat 21%: 5.25 €\ntotal: 35.15 €");
});
