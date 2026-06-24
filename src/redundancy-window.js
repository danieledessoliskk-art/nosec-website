/**
 * redundancy-window.js
 * Analysis of the Redundancy Window (Finestra di Ridondanza).
 *
 * The Redundancy Window is the range [inf, sup] of seed values x
 * that successfully lead to factorization of a given semiprime N.
 */

const { isqrt, isPrime } = require('./math-utils');
const { extractFactors, seedRange } = require('./rpr-decomposition');

/**
 * Compute the redundancy window for a given semiprime N.
 * Scans all valid seeds and identifies which ones yield factors.
 *
 * @param {number} N - A semiprime (product of two primes).
 * @param {object} [options]
 * @param {number} [options.maxSeeds] - Limit the scan range.
 * @returns {{ inf: number, sup: number, count: number, seeds: number[] } | null}
 *   The window bounds, the count of successful seeds, and the list of seeds.
 */
function computeWindow(N, options = {}) {
  if (N <= 1 || isPrime(N)) return null;

  const { min, max } = seedRange(N);
  const limit = options.maxSeeds ? Math.min(max, min + options.maxSeeds - 1) : max;

  const successfulSeeds = [];

  for (let x = min; x <= limit; x++) {
    const result = extractFactors(N, x);
    if (result) {
      successfulSeeds.push(x);
    }
  }

  if (successfulSeeds.length === 0) return null;

  return {
    inf: successfulSeeds[0],
    sup: successfulSeeds[successfulSeeds.length - 1],
    count: successfulSeeds.length,
    seeds: successfulSeeds,
  };
}

/**
 * Compute the width of the redundancy window.
 *
 * @param {number} N - A semiprime.
 * @param {object} [options]
 * @param {number} [options.maxSeeds]
 * @returns {number} The width (sup - inf + 1), or 0 if no window found.
 */
function windowWidth(N, options = {}) {
  const window = computeWindow(N, options);
  if (!window) return 0;
  return window.sup - window.inf + 1;
}

/**
 * Compute the density of successful seeds within the redundancy window.
 * Density = count / width.
 *
 * @param {number} N - A semiprime.
 * @param {object} [options]
 * @param {number} [options.maxSeeds]
 * @returns {number} Density ratio (0 to 1), or 0 if no window found.
 */
function windowDensity(N, options = {}) {
  const window = computeWindow(N, options);
  if (!window) return 0;
  const width = window.sup - window.inf + 1;
  return window.count / width;
}

module.exports = {
  computeWindow,
  windowWidth,
  windowDensity,
};
