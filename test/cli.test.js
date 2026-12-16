import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const CLI_PATH = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const TABLE_OF_THREE = [
  '|   |  2 |  3 |  5 |',
  '| 2 |  4 |  6 | 10 |',
  '| 3 |  6 |  9 | 15 |',
  '| 5 | 10 | 15 | 25 |',
  '',
].join('\n');

function runCli(args, input) {
  return spawnSync(process.execPath, [CLI_PATH, ...args], { input, encoding: 'utf8' });
}

describe('cli', () => {
  it('reads N from an argument', () => {
    const result = runCli(['3']);
    assert.equal(result.stdout, TABLE_OF_THREE);
    assert.equal(result.status, 0);
  });

  it('asks for N when there is no argument', () => {
    const result = runCli([], '3\n');
    assert.equal(result.stdout, TABLE_OF_THREE);
    assert.equal(result.status, 0);
  });

  it('explains invalid input and exits with an error', () => {
    const result = runCli(['abc']);
    assert.match(result.stderr, /whole number from 1 to/);
    assert.equal(result.stdout, '');
    assert.equal(result.status, 1);
  });
});
