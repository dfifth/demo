import { test } from "node:test";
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
