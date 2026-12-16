import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sieve, upperBoundForNthPrime } from '../src/primes/sieve.js';
import { trialDivision } from '../src/primes/trialDivision.js';

const FIRST_TEN_PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];

// Every generator has to pass the same tests, so a new one only needs adding here.
for (const generatePrimes of [sieve, trialDivision]) {
  describe(generatePrimes.name, () => {
    it('returns the first prime', () => {
      assert.deepEqual(generatePrimes(1), [2]);
    });

    it('returns the first ten primes', () => {
      assert.deepEqual(generatePrimes(10), FIRST_TEN_PRIMES);
    });

    it('finds the 1,000th prime', () => {
      const primes = generatePrimes(1000);
      assert.equal(primes.length, 1000);
      assert.equal(primes.at(-1), 7919);
    });
  });
}

describe('sieve', () => {
  it('agrees with trial division for every count up to 500', () => {
    for (let count = 1; count <= 500; count++) {
      assert.deepEqual(sieve(count), trialDivision(count));
    }
  });

  it('generates a million primes in under two seconds', () => {
    const start = performance.now();
    const primes = sieve(1_000_000);
    const elapsed = performance.now() - start;

    assert.equal(primes.at(-1), 15_485_863);
    assert.ok(elapsed < 2000, `took ${Math.round(elapsed)}ms`);
  });
});

describe('upperBoundForNthPrime', () => {
  it('is never below the nth prime', () => {
    trialDivision(5000).forEach((prime, index) => {
      assert.ok(upperBoundForNthPrime(index + 1) >= prime);
    });
  });
});
