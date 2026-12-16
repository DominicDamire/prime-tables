import { formatTable } from './formatTable.js';
import { buildMultiplicationTable } from './multiplicationTable.js';
import { sieve } from './primes/sieve.js';

/**
 * Returns a printable multiplication table of the first `count` primes.
 *
 * `generatePrimes` can be any function that takes a count and returns that
 * many primes in order.
 */
export function createPrimeTable(count, generatePrimes = sieve) {
  const primes = generatePrimes(count);
  return formatTable(buildMultiplicationTable(primes));
}
