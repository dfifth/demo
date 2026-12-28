import { test } from "node:test";
import assert from "node:assert/strict";
import { shippingOf } from "../src/shipping.js";

test("a price for each country", () => assert.equal(shippingOf("PT", 2000), 690));
test("free for a large order", () => assert.equal(shippingOf("ES", 9000), 0));
test("free at exactly 60 €", () => assert.equal(shippingOf("ES", 6000), 0));
test("a country we don't know", () => assert.throws(() => shippingOf("US", 2000), /don't ship to US/));
