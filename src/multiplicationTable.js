/**
 * Multiplies every factor by every other factor.
 *
 * Returns an (N+1) x (N+1) grid. The first row and first column hold the
 * factors themselves, and the top-left corner is null because it has no value.
 */
export function buildMultiplicationTable(factors) {
  const headerRow = [null, ...factors];
  const bodyRows = factors.map((rowFactor) => [
    rowFactor,
    ...factors.map((columnFactor) => rowFactor * columnFactor),
  ]);

  return [headerRow, ...bodyRows];
}
