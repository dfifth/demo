import { test } from "node:test";
import assert from "node:assert/strict";
import { points } from "../src/points.js";

test("gives a point for each euro", () => {
  assert.equal(points(2500), 25);
});
