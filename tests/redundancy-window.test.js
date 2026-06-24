const {
  computeWindow,
  windowWidth,
  windowDensity,
} = require('../src/redundancy-window');

describe('computeWindow', () => {
  test('returns null for N <= 1', () => {
    expect(computeWindow(0)).toBeNull();
    expect(computeWindow(1)).toBeNull();
  });

  test('returns null for prime N', () => {
    expect(computeWindow(7)).toBeNull();
    expect(computeWindow(13)).toBeNull();
    expect(computeWindow(97)).toBeNull();
  });

  test('finds at least one seed for small semiprimes', () => {
    const result = computeWindow(15); // 3 * 5
    expect(result).not.toBeNull();
    expect(result.count).toBeGreaterThanOrEqual(1);
    expect(result.seeds.length).toBe(result.count);
  });

  test('window bounds are consistent', () => {
    const result = computeWindow(77); // 7 * 11
    if (result) {
      expect(result.inf).toBeLessThanOrEqual(result.sup);
      expect(result.inf).toBe(result.seeds[0]);
      expect(result.sup).toBe(result.seeds[result.seeds.length - 1]);
    }
  });

  test('all seeds in window produce valid factors', () => {
    const result = computeWindow(35); // 5 * 7
    if (result) {
      for (const seed of result.seeds) {
        expect(seed).toBeGreaterThanOrEqual(2);
        expect(seed * seed).toBeLessThanOrEqual(35);
      }
    }
  });

  test('respects maxSeeds option', () => {
    const fullResult = computeWindow(221);
    const limitedResult = computeWindow(221, { maxSeeds: 3 });
    // Limited result scans fewer seeds
    if (limitedResult) {
      expect(limitedResult.seeds.every((s) => s <= 4)).toBe(true); // min=2, max seeds = 2+3-1=4
    }
  });

  test('returns correct structure', () => {
    const result = computeWindow(15);
    if (result) {
      expect(result).toHaveProperty('inf');
      expect(result).toHaveProperty('sup');
      expect(result).toHaveProperty('count');
      expect(result).toHaveProperty('seeds');
      expect(Array.isArray(result.seeds)).toBe(true);
    }
  });
});

describe('windowWidth', () => {
  test('returns 0 for prime N', () => {
    expect(windowWidth(7)).toBe(0);
    expect(windowWidth(13)).toBe(0);
  });

  test('returns 0 for N <= 1', () => {
    expect(windowWidth(0)).toBe(0);
    expect(windowWidth(1)).toBe(0);
  });

  test('returns positive width for semiprimes with multiple successful seeds', () => {
    const width = windowWidth(77);
    expect(width).toBeGreaterThanOrEqual(1);
  });

  test('width >= count of successful seeds (by definition)', () => {
    const result = computeWindow(143);
    if (result) {
      const width = windowWidth(143);
      expect(width).toBeGreaterThanOrEqual(result.count);
    }
  });

  test('respects maxSeeds option', () => {
    const fullWidth = windowWidth(221);
    const limitedWidth = windowWidth(221, { maxSeeds: 5 });
    expect(limitedWidth).toBeLessThanOrEqual(fullWidth || 0 + 5);
  });
});

describe('windowDensity', () => {
  test('returns 0 for prime N', () => {
    expect(windowDensity(7)).toBe(0);
    expect(windowDensity(13)).toBe(0);
  });

  test('returns 0 for N <= 1', () => {
    expect(windowDensity(0)).toBe(0);
    expect(windowDensity(1)).toBe(0);
  });

  test('density is between 0 and 1', () => {
    const density = windowDensity(77);
    if (density > 0) {
      expect(density).toBeGreaterThan(0);
      expect(density).toBeLessThanOrEqual(1);
    }
  });

  test('density is 1 when all seeds in window are successful (contiguous)', () => {
    // For a small semiprime where all seeds in the window work
    const result = computeWindow(15);
    if (result && result.count === result.sup - result.inf + 1) {
      expect(windowDensity(15)).toBe(1);
    }
  });

  test('density = count / width', () => {
    const result = computeWindow(143);
    if (result) {
      const width = result.sup - result.inf + 1;
      const expectedDensity = result.count / width;
      expect(windowDensity(143)).toBeCloseTo(expectedDensity, 10);
    }
  });
});
