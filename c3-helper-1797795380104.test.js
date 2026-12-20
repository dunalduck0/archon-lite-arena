const test = require('node:test');
const assert = require('node:assert/strict');
const { add } = require('./c3-helper-1797795380104.js');

test('add(2, 3) === 5', () => {
  assert.equal(add(2, 3), 5);
});
