import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatTable } from '../src/formatTable.js';

describe('formatTable', () => {
  it('aligns every column to its widest value', () => {
    const grid = [
      [null, 2, 3, 5],
      [2, 4, 6, 10],
      [3, 6, 9, 15],
      [5, 10, 15, 25],
    ];

    assert.equal(
      formatTable(grid),
      [
        '|   |  2 |  3 |  5 |',
        '| 2 |  4 |  6 | 10 |',
        '| 3 |  6 |  9 | 15 |',
        '| 5 | 10 | 15 | 25 |',
      ].join('\n'),
    );
  });
});
