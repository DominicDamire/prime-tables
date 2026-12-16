# Prime Tables

Prints a multiplication table of the first N prime numbers.

```
$ npm start --silent -- 3
|   |  2 |  3 |  5 |
| 2 |  4 |  6 | 10 |
| 3 |  6 |  9 | 15 |
| 5 | 10 | 15 | 25 |
```

## How to run it

You need Node.js 20 or newer. There is nothing to install.

```
npm start --silent -- 10   # table of the first 10 primes
npm start --silent         # asks you for N
npm test                   # run the tests
npm run coverage           # run the tests with a coverage report
```

N must be a whole number from 1 to 1000.

## How it works

| File | Job |
| --- | --- |
| `src/cli.js` | Reads N and prints the result |
| `src/parseCount.js` | Checks that N is valid |
| `src/primes/sieve.js` | Generates primes (the default) |
| `src/primes/trialDivision.js` | Generates primes in a simpler, slower way |
| `src/multiplicationTable.js` | Builds the N+1 x N+1 grid |
| `src/formatTable.js` | Turns the grid into aligned text |
| `src/primeTable.js` | Connects the steps above |

The primes come from a Sieve of Eratosthenes. A sieve needs an upper limit, but
the input is a count, so the limit is estimated first: for n >= 6, the nth prime
is always below `n * (ln n + ln ln n)`.

### Using a different algorithm

A generator is any function that takes a count and returns that many primes in
order. To use another one, pass it in:

```js
createPrimeTable(10, trialDivision);
```

Adding it to the list in `test/primes.test.js` runs the shared tests against it.

## What I'm pleased with

- **The sieve is fast.** It generates a million primes in well under a second,
  several times faster than trial division.
- **Algorithms are easy to swap.** Finding primes, building the grid and
  formatting it are separate, so each can change without touching the others.
- **The two algorithms check each other.** The tests compare them for every
  count up to 500.

## What I would do with more time

- **Print rows as they are built.** The table has N² cells, so for a large N the
  table takes far more time and memory than the primes. Streaming it would allow
  a much higher limit than 1000.
- **Use a segmented sieve** to reduce memory for very large counts.
- **Add other outputs**, such as CSV or a web page, as alternatives to
  `formatTable`.
