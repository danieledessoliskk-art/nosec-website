/**
 * math-utils.js
 * Low-level mathematical utility functions for the NOSEC RPR framework.
 */

/**
 * Check if a number is a perfect square.
 * @param {number} n
 * @returns {number} The integer square root if n is a perfect square, otherwise -1.
 */
function isPerfectSquare(n) {
  if (n < 0) return -1;
  if (n === 0) return 0;
  const sqrtN = Math.floor(Math.sqrt(n));
  if (sqrtN * sqrtN === n) {
    return sqrtN;
  }
  return -1;
}

/**
 * Integer square root (floor).
 * @param {number} n - Non-negative integer.
 * @returns {number} floor(sqrt(n))
 */
function isqrt(n) {
  if (n < 0) throw new RangeError('isqrt requires a non-negative argument');
  if (n === 0) return 0;
  let x = Math.floor(Math.sqrt(n));
  // Newton correction for large values where floating-point is imprecise
  while (x * x > n) x--;
  while ((x + 1) * (x + 1) <= n) x++;
  return x;
}

/**
 * Deterministic primality test for small integers (trial division).
 * @param {number} n
 * @returns {boolean}
 */
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

/**
 * Greatest common divisor (Euclidean algorithm).
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/**
 * Generate an array of primes up to limit using the Sieve of Eratosthenes.
 * @param {number} limit
 * @returns {number[]}
 */
function sieveOfEratosthenes(limit) {
  if (limit < 2) return [];
  const sieve = new Array(limit + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= limit; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= limit; j += i) {
        sieve[j] = false;
      }
    }
  }
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (sieve[i]) primes.push(i);
  }
  return primes;
}

/**
 * Check parity concordance: whether two numbers have the same parity.
 * @param {number} a
 * @param {number} b
 * @returns {boolean}
 */
function hasSameParity(a, b) {
  return (a % 2 === 0) === (b % 2 === 0);
}

module.exports = {
  isPerfectSquare,
  isqrt,
  isPrime,
  gcd,
  sieveOfEratosthenes,
  hasSameParity,
};
