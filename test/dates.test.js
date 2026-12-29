import { test } from "node:test";
import assert from "node:assert/strict";
import { due } from "../src/dates.js";

test("an invoice is due on the 5th of the next month", () => {
  assert.equal(due(new Date(2026, 1, 14)), "2026-03-05");
});

test("an invoice of today has a due date that exists", () => {
  assert.ok(new Date(due(new Date())) > new Date(), "due date is in the future");
});
