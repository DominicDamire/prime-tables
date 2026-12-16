// A bigger table is too wide to read and slow to print.
export const MAX_COUNT = 1000;

/** Converts user input to a whole number from 1 to MAX_COUNT, or throws. */
export function parseCount(input) {
  const text = input.trim();
  const count = Number(text);

  if (!/^\d+$/.test(text) || count < 1 || count > MAX_COUNT) {
    throw new RangeError(`Please enter a whole number from 1 to ${MAX_COUNT}.`);
  }

  return count;
}
