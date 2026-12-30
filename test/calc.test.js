const test = require("node:test");
const assert = require("node:assert");
const { add, multiply } = require("../src/calc");

test("add works", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("multiply works", () => {
  assert.strictEqual(multiply(2, 3), 6);
});
