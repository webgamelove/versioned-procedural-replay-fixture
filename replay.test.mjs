import assert from 'node:assert/strict';
import test from 'node:test';

import { createReplayRecord, replay } from './replay.mjs';

const lengths = { short: 2, long: 4 };
const markers = (seed, mode, spacing) => Array.from(
  { length: lengths[mode] }, (_, index) => seed + index * spacing,
);
const original = new Map([['v1', (seed, mode) => markers(seed, mode, 3)]]);
const upgraded = new Map([...original, ['v2', (seed, mode) => markers(seed, mode, 7)]]);

test('a stored record keeps its version after the default changes', () => {
  const config = { seed: 12, mode: 'long' };
  const record = createReplayRecord(config, 'v1');
  const saved = JSON.parse(JSON.stringify(record));
  const beforeUpdate = replay(saved, original);

  assert.deepEqual(beforeUpdate, [12, 15, 18, 21]);
  assert.deepEqual(replay(saved, upgraded), beforeUpdate);
  assert.deepEqual(replay(createReplayRecord(config, 'v2'), upgraded), [12, 19, 26, 33]);
});

test('the saved mode is part of deterministic replay', () => {
  const short = createReplayRecord({ seed: 8, mode: 'short' }, 'v1');
  const long = createReplayRecord({ seed: 8, mode: 'long' }, 'v1');

  assert.deepEqual(replay(short, upgraded), [8, 11]);
  assert.deepEqual(replay(long, upgraded), [8, 11, 14, 17]);
});

test('a missing legacy generator fails explicitly', () => {
  const saved = createReplayRecord({ seed: 8, mode: 'short' }, 'v1');
  const newOnly = new Map([['v2', upgraded.get('v2')]]);

  assert.throws(() => replay(saved, newOnly), /Unknown generator version: v1/);
});
