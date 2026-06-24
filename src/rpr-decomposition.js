/**
 * rpr-decomposition.js
 * Core RPR (Rappresentazioni Quadratiche Ricorsive) polynomial decomposition module.
 *
 * Implements the geometric decomposition: N = x² + bx + c
 * where:
 *   b = floor((N - x²) / x)   (geometric imbalance)
 *   c = N - x² - bx            (residual remainder)
 */

const { isPerfectSquare, isqrt, hasSameParity } = require('./math-utils');

/**
 * Compute the RPR polynomial decomposition of N for a given seed x.
 * Returns the coefficients { b, c } such that N = x² + bx + c.
 *
 * @param {number} N - The integer to decompose.
 * @param {number} x - The seed value (must satisfy 2 <= x <= sqrt(N)).
 * @returns {{ b: number, c: number }} The geometric coefficients.
 * @throws {RangeError} If x is out of valid range.
 */
function decompose(N, x) {
  if (x < 2) throw new RangeError('Seed x must be >= 2');
  if (x * x > N) throw new RangeError('Seed x must be <= sqrt(N)');

  const b = Math.floor((N - x * x) / x);
  const c = N - x * x - b * x;
  return { b, c };
}

/**
 * Compute the discriminant of the RPR polynomial.
 * Δ = b² - 4c
 *
 * @param {number} b - The geometric imbalance.
 * @param {number} c - The residual remainder.
 * @returns {number} The discriminant.
 */
function discriminant(b, c) {
  return b * b - 4 * c;
}

/**
 * Attempt to extract integer factors from the RPR decomposition.
 * If Δ = b² - 4c is a perfect square AND sqrt(Δ) has the same parity as b,
 * the polynomial roots yield the factors.
 *
 * @param {number} N - The composite number.
 * @param {number} x - The seed.
 * @returns {{ factor1: number, factor2: number } | null} Factors or null if not found.
 */
function extractFactors(N, x) {
  const { b, c } = decompose(N, x);
  const delta = discriminant(b, c);

  if (delta < 0) return null;

  const sqrtDelta = isPerfectSquare(delta);
  if (sqrtDelta === -1) return null;

  // Parity concordance check
  if (!hasSameParity(b, sqrtDelta)) return null;

  const root1 = (b + sqrtDelta) / 2;
  const root2 = (b - sqrtDelta) / 2;

  // The factors are (x + root1) and (x + root2) if they divide N
  const factor1 = x + root1;
  const factor2 = x + root2;

  if (factor1 > 1 && factor2 > 1 && factor1 * factor2 === N) {
    return { factor1, factor2 };
  }

  return null;
}

/**
 * Validate the RPR identity: N must equal x² + bx + c.
 *
 * @param {number} N
 * @param {number} x
 * @param {number} b
 * @param {number} c
 * @returns {boolean}
 */
function validateIdentity(N, x, b, c) {
  return N === x * x + b * x + c;
}

/**
 * Compute the valid seed range [2, floor(sqrt(N))] for a given N.
 *
 * @param {number} N
 * @returns {{ min: number, max: number }}
 */
function seedRange(N) {
  return { min: 2, max: isqrt(N) };
}

module.exports = {
  decompose,
  discriminant,
  extractFactors,
  validateIdentity,
  seedRange,
};
