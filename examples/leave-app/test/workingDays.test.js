const test = require('node:test');
const assert = require('node:assert');
const { countWorkingDays } = require('../src/lib/workingDays');

test('skips Fridays', () => {
  // 2026-12-10 is a Thursday, 2026-12-12 a Saturday.
  assert.strictEqual(countWorkingDays(new Date('2026-12-10'), new Date('2026-12-12')), 2);
});

test('skips declared holidays', () => {
  const days = countWorkingDays(new Date('2026-12-14'), new Date('2026-12-16'), [new Date('2026-12-16')]);
  assert.strictEqual(days, 2);
});
