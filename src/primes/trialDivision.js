/**
 * Returns the first `count` primes by testing each candidate in turn.
 *
 * A number is prime if no smaller prime divides it. Only primes up to its
 * square root need checking, because any larger factor has a smaller partner.
 */
export function trialDivision(count) {
  const primes = [];

  for (let candidate = 2; primes.length < count; candidate++) {
    if (isPrime(candidate, primes)) {
      primes.push(candidate);
    }
  }

  return primes;
}

function isPrime(candidate, smallerPrimes) {
  for (const prime of smallerPrimes) {
    if (prime * prime > candidate) return true;
    if (candidate % prime === 0) return false;
  }
  return true;
}
