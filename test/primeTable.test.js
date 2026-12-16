import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createPrimeTable } from '../src/primeTable.js';
import { trialDivision } from '../src/primes/trialDivision.js';

describe('createPrimeTable', () => {
  it('has N+1 rows and N+1 columns', () => {
    const rows = createPrimeTable(10).split('\n');

    assert.equal(rows.length, 11);
    for (const row of rows) {
      assert.equal(row.split('|').length - 2, 11);
    }
  });

  it('uses whichever prime generator it is given', () => {
    const fakeGenerator = () => [2, 3];
    assert.equal(createPrimeTable(2, fakeGenerator), '|   | 2 | 3 |\n| 2 | 4 | 6 |\n| 3 | 6 | 9 |');
  });

  it('gives the same table with either generator', () => {
    assert.equal(createPrimeTable(50), createPrimeTable(50, trialDivision));
  });
});
