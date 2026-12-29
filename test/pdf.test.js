import { test } from "node:test";
import assert from "node:assert/strict";
import { invoicePdf } from "../src/pdf.js";

test("PDF invoice function exists and returns a buffer", () => {
  const buf = invoicePdf({ lines:[{name:"mug",price:1250,count:2}]}, 'es');
  assert.ok(Buffer.isBuffer(buf));
});
