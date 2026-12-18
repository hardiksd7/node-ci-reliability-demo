const assert = require("assert");
const { add, divide } = require("../src/calculator");

assert.strictEqual(add(2, 3), 5, "Expected add(2, 3) to equal 5");
assert.strictEqual(divide(10, 2), 5, "Expected divide(10, 2) to equal 5");
assert.throws(() => divide(10, 0), /Division by zero/);

console.log("All baseline unit tests passed");
