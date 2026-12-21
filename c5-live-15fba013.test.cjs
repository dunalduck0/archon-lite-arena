const test = require('node:test'); const assert = require('node:assert/strict'); test('c5 live repair probe', () => { assert.notEqual(process.env.CI, 'true', 'intentional c5 live repair probe'); });
