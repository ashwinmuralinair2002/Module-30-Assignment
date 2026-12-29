// Assignment 2: Memoization in TypeScript

// Memoization means caching the result of an expensive function call
// so the same input does not need to be calculated again.
function memoize<T extends string | number, R>(fn: (arg: T) => R): (arg: T) => R {
  // The cache stores previously computed inputs as keys and their outputs as values.
  const cache = new Map<T, R>();

  return (arg: T): R => {
    // Reuse the cached value if this input was already calculated before.
    if (cache.has(arg)) {
      console.log(`[CACHE HIT] Returning cached result for ${arg}`);
      return cache.get(arg)!;
    }

    console.log(`[CALCULATING] Computing result for ${arg}`);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

// Memoization turns exponential recursive calls (O(2^n)) into linear time (O(n))
// because each Fibonacci number is calculated only once and then reused.
const fibonacci = memoize((n: number): number => {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
});

console.log("--- First call: fibonacci(6) ---");
console.log("Result:", fibonacci(6));

console.log("\n--- Second call: fibonacci(6) (already cached) ---");
console.log("Result:", fibonacci(6));

console.log("\n--- Third call: fibonacci(7) (reuses cached 6 and 5) ---");
console.log("Result:", fibonacci(7));
