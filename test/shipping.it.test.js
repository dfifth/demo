import { test } from "node:test";
import assert from "node:assert/strict";
import { shippingOf } from "../src/shipping.js";

// Italy shipping rules

// small order should throw
try {
  shippingOf("IT", 5000);
  assert.fail("expected error");
} catch (e) {
  assert.match(e.message, /don't ship to IT/);
}

// large order should also throw
try { shippingOf("IT", 6000); assert.fail("expected error"); } catch(e){ assert.match(e.message,/don't ship to IT/); }
