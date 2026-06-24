const {
  isPerfectSquare,
  isqrt,
  isPrime,
  gcd,
  sieveOfEratosthenes,
  hasSameParity,
} = require('../src/math-utils');

describe('isPerfectSquare', () => {
  test('returns 0 for 0', () => {
    expect(isPerfectSquare(0)).toBe(0);
  });

  test('returns -1 for negative numbers', () => {
    expect(isPerfectSquare(-1)).toBe(-1);
    expect(isPerfectSquare(-100)).toBe(-1);
  });

  test('returns sqrt for perfect squares', () => {
    expect(isPerfectSquare(1)).toBe(1);
    expect(isPerfectSquare(4)).toBe(2);
    expect(isPerfectSquare(9)).toBe(3);
    expect(isPerfectSquare(16)).toBe(4);
    expect(isPerfectSquare(25)).toBe(5);
    expect(isPerfectSquare(100)).toBe(10);
    expect(isPerfectSquare(10000)).toBe(100);
  });

  test('returns -1 for non-perfect squares', () => {
    expect(isPerfectSquare(2)).toBe(-1);
    expect(isPerfectSquare(3)).toBe(-1);
    expect(isPerfectSquare(5)).toBe(-1);
    expect(isPerfectSquare(7)).toBe(-1);
    expect(isPerfectSquare(8)).toBe(-1);
    expect(isPerfectSquare(10)).toBe(-1);
    expect(isPerfectSquare(99)).toBe(-1);
  });
});

describe('isqrt', () => {
  test('returns 0 for 0', () => {
    expect(isqrt(0)).toBe(0);
  });

  test('throws for negative numbers', () => {
    expect(() => isqrt(-1)).toThrow(RangeError);
    expect(() => isqrt(-100)).toThrow(RangeError);
  });

  test('returns correct floor(sqrt(n)) for perfect squares', () => {
    expect(isqrt(1)).toBe(1);
    expect(isqrt(4)).toBe(2);
    expect(isqrt(9)).toBe(3);
    expect(isqrt(16)).toBe(4);
    expect(isqrt(10000)).toBe(100);
  });

  test('returns correct floor(sqrt(n)) for non-perfect squares', () => {
    expect(isqrt(2)).toBe(1);
    expect(isqrt(3)).toBe(1);
    expect(isqrt(5)).toBe(2);
    expect(isqrt(8)).toBe(2);
    expect(isqrt(10)).toBe(3);
    expect(isqrt(15)).toBe(3);
    expect(isqrt(99)).toBe(9);
    expect(isqrt(101)).toBe(10);
  });
});

describe('isPrime', () => {
  test('returns false for numbers < 2', () => {
    expect(isPrime(0)).toBe(false);
    expect(isPrime(1)).toBe(false);
    expect(isPrime(-5)).toBe(false);
  });

  test('identifies small primes correctly', () => {
    expect(isPrime(2)).toBe(true);
    expect(isPrime(3)).toBe(true);
    expect(isPrime(5)).toBe(true);
    expect(isPrime(7)).toBe(true);
    expect(isPrime(11)).toBe(true);
    expect(isPrime(13)).toBe(true);
    expect(isPrime(17)).toBe(true);
    expect(isPrime(19)).toBe(true);
    expect(isPrime(23)).toBe(true);
    expect(isPrime(97)).toBe(true);
  });

  test('identifies composites correctly', () => {
    expect(isPrime(4)).toBe(false);
    expect(isPrime(6)).toBe(false);
    expect(isPrime(8)).toBe(false);
    expect(isPrime(9)).toBe(false);
    expect(isPrime(15)).toBe(false);
    expect(isPrime(21)).toBe(false);
    expect(isPrime(25)).toBe(false);
    expect(isPrime(100)).toBe(false);
  });

  test('handles edge cases for 6k +/- 1 composites', () => {
    // 25 = 5*5, 35 = 5*7, 49 = 7*7
    expect(isPrime(25)).toBe(false);
    expect(isPrime(35)).toBe(false);
    expect(isPrime(49)).toBe(false);
  });
});

describe('gcd', () => {
  test('basic gcd computations', () => {
    expect(gcd(12, 8)).toBe(4);
    expect(gcd(15, 10)).toBe(5);
    expect(gcd(7, 13)).toBe(1);
    expect(gcd(100, 75)).toBe(25);
  });

  test('gcd with zero', () => {
    expect(gcd(0, 5)).toBe(5);
    expect(gcd(5, 0)).toBe(5);
    expect(gcd(0, 0)).toBe(0);
  });

  test('gcd with negative numbers', () => {
    expect(gcd(-12, 8)).toBe(4);
    expect(gcd(12, -8)).toBe(4);
    expect(gcd(-12, -8)).toBe(4);
  });

  test('gcd of coprime numbers is 1', () => {
    expect(gcd(17, 31)).toBe(1);
    expect(gcd(14, 15)).toBe(1);
  });
});

describe('sieveOfEratosthenes', () => {
  test('returns empty array for limit < 2', () => {
    expect(sieveOfEratosthenes(0)).toEqual([]);
    expect(sieveOfEratosthenes(1)).toEqual([]);
  });

  test('returns [2] for limit = 2', () => {
    expect(sieveOfEratosthenes(2)).toEqual([2]);
  });

  test('returns correct primes up to 30', () => {
    expect(sieveOfEratosthenes(30)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
  });

  test('returns correct count of primes up to 100', () => {
    const primes = sieveOfEratosthenes(100);
    expect(primes.length).toBe(25); // There are 25 primes below 100
    expect(primes[0]).toBe(2);
    expect(primes[primes.length - 1]).toBe(97);
  });

  test('all returned numbers are prime', () => {
    const primes = sieveOfEratosthenes(50);
    primes.forEach((p) => {
      expect(isPrime(p)).toBe(true);
    });
  });
});

describe('hasSameParity', () => {
  test('two even numbers have same parity', () => {
    expect(hasSameParity(2, 4)).toBe(true);
    expect(hasSameParity(0, 100)).toBe(true);
  });

  test('two odd numbers have same parity', () => {
    expect(hasSameParity(1, 3)).toBe(true);
    expect(hasSameParity(7, 99)).toBe(true);
  });

  test('even and odd have different parity', () => {
    expect(hasSameParity(2, 3)).toBe(false);
    expect(hasSameParity(1, 4)).toBe(false);
    expect(hasSameParity(0, 1)).toBe(false);
  });
});
