export function createReplayRecord({ seed, mode }, generatorVersion) {
  return { seed, mode, generatorVersion };
}

export function replay(record, generators) {
  const generator = generators.get(record.generatorVersion);
  if (typeof generator !== 'function') {
    throw new RangeError(`Unknown generator version: ${record.generatorVersion}`);
  }

  return generator(record.seed, record.mode);
}
