/**
 * Returns the first `count` primes using the Sieve of Eratosthenes.
 *
 * The sieve finds every prime up to a limit, but we are given a count, so we
 * first work out a limit that is guaranteed to contain enough primes.
 */
export function sieve(count) {
  const limit = upperBoundForNthPrime(count);
  const isComposite = markComposites(limit);
  const primes = [];

  for (let number = 2; primes.length < count; number++) {
    if (!isComposite[number]) {
      primes.push(number);
    }
  }

  return primes;
}

/**
 * For n >= 6 the nth prime is always below n * (ln n + ln ln n).
 * The formula does not hold below that, so use 11, the 5th prime.
 */
export function upperBoundForNthPrime(n) {
  if (n < 6) return 11;
  return Math.ceil(n * (Math.log(n) + Math.log(Math.log(n))));
}

function markComposites(limit) {
  const isComposite = new Uint8Array(limit + 1);

  for (let number = 2; number * number <= limit; number++) {
    if (isComposite[number]) continue;

    // Smaller multiples were already marked by smaller primes.
    for (let multiple = number * number; multiple <= limit; multiple += number) {
      isComposite[multiple] = 1;
    }
  }

  return isComposite;
}
