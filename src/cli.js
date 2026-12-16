import { createInterface } from 'node:readline/promises';
import { parseCount } from './parseCount.js';
import { createPrimeTable } from './primeTable.js';

async function askForCount() {
  const prompt = createInterface({ input: process.stdin, output: process.stderr });
  try {
    return await prompt.question('How many primes? ');
  } finally {
    prompt.close();
  }
}

try {
  const input = process.argv[2] ?? (await askForCount());
  console.log(createPrimeTable(parseCount(input)));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
