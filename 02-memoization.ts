// Assignment 2: Memoization in TypeScript

// Cache function results by input
function memoize<T extends string | number, R>(fn: (arg: T) => R): (arg: T) => R {
  const cache = new Map<T, R>();

  return (arg: T): R => {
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

// Recursive Fibonacci using memoized results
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
