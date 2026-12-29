import { test } from "node:test";
import assert from "node:assert/strict";
import { discountOf } from "../src/discount.js";

test("a percentage", () => assert.equal(discountOf("WELCOME10", 2500), 250));
test("only from an amount on", () => {
  assert.equal(discountOf("SUMMER25", 4999), 0);
  assert.equal(discountOf("SUMMER25", 5000), 1250);
});
test("an unknown code takes nothing off", () => assert.equal(discountOf("NOPE", 2500), 0));

// new tests for case‑insensitive and whitespace handling

test("code is case‑insensitive", () => assert.equal(discountOf("welcome10", 2500), 250));

test("code is trimmed of surrounding whitespace", () => assert.equal(discountOf("  welcome10  ", 2500), 250));
