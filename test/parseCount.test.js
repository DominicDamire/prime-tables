import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_COUNT, parseCount } from '../src/parseCount.js';

describe('parseCount', () => {
  it('accepts whole numbers in range', () => {
    assert.equal(parseCount('1'), 1);
    assert.equal(parseCount(' 10 '), 10);
    assert.equal(parseCount(String(MAX_COUNT)), MAX_COUNT);
  });

  for (const input of ['', '0', '-1', '2.5', 'abc', '1e2', '3 4', String(MAX_COUNT + 1)]) {
    it(`rejects "${input}"`, () => {
      assert.throws(() => parseCount(input), RangeError);
    });
  }
});
