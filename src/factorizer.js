/**
 * factorizer.js
 * High-level factorization engine using the RPR method.
 *
 * Implements both direct discriminant resolution and recursive residue exploration.
 */

const { isPrime, isqrt, sieveOfEratosthenes } = require('./math-utils');
const { decompose, extractFactors, seedRange } = require('./rpr-decomposition');

/**
 * Pre-sieve: attempt trial division with small primes.
 * Returns a factor if found, otherwise null.
 *
 * @param {number} N - The number to factor.
 * @param {number} limit - Upper bound for trial primes.
 * @returns {number | null} A small prime factor or null.
 */
function trialDivision(N, limit = 10000) {
  if (N <= 1) return null;
  const primes = sieveOfEratosthenes(Math.min(limit, isqrt(N)));
  for (const p of primes) {
    if (N % p === 0) return p;
  }
  return null;
}

/**
 * Compute the dynamic sieve limit based on the bit-length of N.
 * Mirrors the C++ engine: limit = min(bits² * 10, 1_000_000), at least 10_000.
 *
 * @param {number} N
 * @returns {number}
 */
function dynamicSieveLimit(N) {
  const bits = Math.floor(Math.log2(N)) + 1;
  let limit = bits * bits * 10;
  if (limit < 10000) limit = 10000;
  if (limit > 1000000) limit = 1000000;
  return limit;
}

/**
 * Attempt RPR factorization by scanning all seeds in [2, sqrt(N)].
 * Returns factors if found, otherwise null.
 *
 * @param {number} N - A composite number.
 * @param {object} [options]
 * @param {number} [options.maxSeeds] - Limit the number of seeds to try.
 * @returns {{ factor1: number, factor2: number } | null}
 */
function rprScan(N, options = {}) {
  if (N <= 1) return null;
  if (isPrime(N)) return null;

  const { min, max } = seedRange(N);
  const maxSeeds = options.maxSeeds || (max - min + 1);
  const limit = Math.min(max, min + maxSeeds - 1);

  for (let x = min; x <= limit; x++) {
    const result = extractFactors(N, x);
    if (result) return result;
  }
  return null;
}

/**
 * Recursive RPR factorization: if direct resolution fails for a seed,
 * recurse on the residue c.
 *
 * @param {number} N - The number to factor.
 * @param {number} [maxDepth=5] - Maximum recursion depth.
 * @param {number} [maxSeedsPerLevel=10] - Seeds to try at each level.
 * @returns {{ factor1: number, factor2: number } | null}
 */
function rprRecursive(N, maxDepth = 5, maxSeedsPerLevel = 10) {
  if (N <= 1) return null;
  if (isPrime(N)) return null;

  function recurse(current, depth) {
    if (depth > maxDepth) return null;
    if (current <= 1) return null;
    if (isPrime(current)) return null;

    const { min, max } = seedRange(current);
    const limit = Math.min(max, min + maxSeedsPerLevel - 1);

    for (let x = min; x <= limit; x++) {
      const result = extractFactors(current, x);
      if (result) return result;

      // Recurse on residue c
      const { c } = decompose(current, x);
      if (c > 1 && c < current) {
        const subResult = recurse(c, depth + 1);
        if (subResult) {
          // Check if subResult factors also divide the original N
          if (N % subResult.factor1 === 0) {
            return { factor1: subResult.factor1, factor2: N / subResult.factor1 };
          }
          if (N % subResult.factor2 === 0) {
            return { factor1: subResult.factor2, factor2: N / subResult.factor2 };
          }
        }
      }
    }
    return null;
  }

  return recurse(N, 0);
}

/**
 * Full factorization pipeline combining trial division and RPR scan.
 *
 * @param {number} N - The number to factor.
 * @returns {{ factor1: number, factor2: number } | null}
 */
function factorize(N) {
  if (N <= 1) return null;
  if (isPrime(N)) return null;

  // Phase 1: Trial division with dynamic limit
  const limit = dynamicSieveLimit(N);
  const trivialFactor = trialDivision(N, limit);
  if (trivialFactor) {
    return { factor1: trivialFactor, factor2: N / trivialFactor };
  }

  // Phase 2: RPR exhaustive scan
  const rprResult = rprScan(N);
  if (rprResult) return rprResult;

  // Phase 3: Recursive residue exploration
  return rprRecursive(N);
}

module.exports = {
  trialDivision,
  dynamicSieveLimit,
  rprScan,
  rprRecursive,
  factorize,
};
