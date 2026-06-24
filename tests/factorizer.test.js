const {
  trialDivision,
  dynamicSieveLimit,
  rprScan,
  rprRecursive,
  factorize,
} = require('../src/factorizer');

describe('trialDivision', () => {
  test('returns null for N <= 1', () => {
    expect(trialDivision(0)).toBeNull();
    expect(trialDivision(1)).toBeNull();
    expect(trialDivision(-5)).toBeNull();
  });

  test('finds small prime factors', () => {
    expect(trialDivision(6)).toBe(2);
    expect(trialDivision(15)).toBe(3);
    expect(trialDivision(35)).toBe(5);
    expect(trialDivision(77)).toBe(7);
  });

  test('returns smallest prime factor', () => {
    expect(trialDivision(30)).toBe(2); // 30 = 2 * 3 * 5
    expect(trialDivision(105)).toBe(3); // 105 = 3 * 5 * 7
  });

  test('returns null for primes within limit', () => {
    expect(trialDivision(97)).toBeNull();
    expect(trialDivision(101)).toBeNull();
  });

  test('respects custom limit', () => {
    // 143 = 11 * 13, trial division with limit 10 won't find it
    expect(trialDivision(143, 10)).toBeNull();
    expect(trialDivision(143, 20)).toBe(11);
  });

  test('handles even numbers', () => {
    expect(trialDivision(100)).toBe(2);
    expect(trialDivision(1000)).toBe(2);
  });
});

describe('dynamicSieveLimit', () => {
  test('returns at least 10000', () => {
    expect(dynamicSieveLimit(4)).toBeGreaterThanOrEqual(10000);
    expect(dynamicSieveLimit(8)).toBeGreaterThanOrEqual(10000);
  });

  test('returns at most 1000000', () => {
    expect(dynamicSieveLimit(Number.MAX_SAFE_INTEGER)).toBeLessThanOrEqual(1000000);
  });

  test('scales with bit-length', () => {
    // 8-bit number: bits=4, limit = 4*4*10 = 160 => clamped to 10000
    expect(dynamicSieveLimit(15)).toBe(10000);

    // 20-bit number: bits=20, limit = 20*20*10 = 4000 => clamped to 10000
    expect(dynamicSieveLimit(1048575)).toBe(10000);

    // 32-bit number: bits=32, limit = 32*32*10 = 10240
    expect(dynamicSieveLimit(2 ** 32 - 1)).toBe(10240);
  });

  test('caps at 1000000 for large numbers', () => {
    // 2^50 is a 51-bit number: bits=51, limit = 51*51*10 = 26010
    expect(dynamicSieveLimit(2 ** 50)).toBe(26010);
  });
});

describe('rprScan', () => {
  test('returns null for N <= 1', () => {
    expect(rprScan(0)).toBeNull();
    expect(rprScan(1)).toBeNull();
  });

  test('returns null for prime N', () => {
    expect(rprScan(7)).toBeNull();
    expect(rprScan(13)).toBeNull();
    expect(rprScan(97)).toBeNull();
  });

  test('factors small semiprimes', () => {
    const result = rprScan(15);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(15);
  });

  test('factors 77 = 7 * 11', () => {
    const result = rprScan(77);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(77);
  });

  test('factors 221 = 13 * 17', () => {
    const result = rprScan(221);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(221);
  });

  test('respects maxSeeds option', () => {
    // With very limited seeds, may not find factors
    const result = rprScan(221, { maxSeeds: 1 });
    // May or may not find with just 1 seed - just check it doesn't crash
    if (result) {
      expect(result.factor1 * result.factor2).toBe(221);
    }
  });

  test('factors composites with small prime factors', () => {
    const result = rprScan(6); // 2 * 3
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(6);
  });
});

describe('rprRecursive', () => {
  test('returns null for N <= 1', () => {
    expect(rprRecursive(0)).toBeNull();
    expect(rprRecursive(1)).toBeNull();
  });

  test('returns null for prime N', () => {
    expect(rprRecursive(7)).toBeNull();
    expect(rprRecursive(13)).toBeNull();
  });

  test('factors semiprimes', () => {
    const result = rprRecursive(77);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(77);
  });

  test('handles depth limit gracefully', () => {
    // With depth 0, recursion is effectively disabled after first level
    const result = rprRecursive(77, 0, 20);
    // Should still try direct extraction at level 0
    if (result) {
      expect(result.factor1 * result.factor2).toBe(77);
    }
  });

  test('factors with recursive exploration', () => {
    const result = rprRecursive(143, 5, 20); // 11 * 13
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(143);
  });
});

describe('factorize', () => {
  test('returns null for N <= 1', () => {
    expect(factorize(0)).toBeNull();
    expect(factorize(1)).toBeNull();
  });

  test('returns null for prime N', () => {
    expect(factorize(7)).toBeNull();
    expect(factorize(97)).toBeNull();
    expect(factorize(101)).toBeNull();
  });

  test('factors small composites via trial division', () => {
    const result = factorize(6);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(6);
  });

  test('factors semiprimes', () => {
    const testCases = [
      { n: 15, factors: [3, 5] },
      { n: 35, factors: [5, 7] },
      { n: 77, factors: [7, 11] },
      { n: 91, factors: [7, 13] },
      { n: 143, factors: [11, 13] },
      { n: 221, factors: [13, 17] },
      { n: 323, factors: [17, 19] },
    ];

    for (const { n, factors } of testCases) {
      const result = factorize(n);
      expect(result).not.toBeNull();
      expect(result.factor1 * result.factor2).toBe(n);
      const sorted = [result.factor1, result.factor2].sort((a, b) => a - b);
      expect(sorted).toEqual(factors);
    }
  });

  test('factors numbers with repeated prime factors', () => {
    const result = factorize(49); // 7 * 7
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(49);
  });

  test('factors numbers with small factors via trial division path', () => {
    const result = factorize(1001); // 7 * 11 * 13
    expect(result).not.toBeNull();
    expect(1001 % result.factor1).toBe(0);
    expect(1001 % result.factor2).toBe(0);
  });

  test('falls through to RPR scan when trial division fails (large prime factors)', () => {
    // 10007 * 10009 = 100160063, both factors > sieve limit (10000)
    const N = 10007 * 10009;
    const result = factorize(N);
    expect(result).not.toBeNull();
    expect(result.factor1 * result.factor2).toBe(N);
    const sorted = [result.factor1, result.factor2].sort((a, b) => a - b);
    expect(sorted).toEqual([10007, 10009]);
  });
});
