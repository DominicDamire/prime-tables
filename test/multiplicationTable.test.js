import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildMultiplicationTable } from '../src/multiplicationTable.js';

describe('buildMultiplicationTable', () => {
  it('builds the example from the brief', () => {
    assert.deepEqual(buildMultiplicationTable([2, 3, 5]), [
      [null, 2, 3, 5],
      [2, 4, 6, 10],
      [3, 6, 9, 15],
      [5, 10, 15, 25],
    ]);
  });

  it('builds a 2 x 2 grid for a single factor', () => {
    assert.deepEqual(buildMultiplicationTable([2]), [
      [null, 2],
      [2, 4],
    ]);
  });
});
