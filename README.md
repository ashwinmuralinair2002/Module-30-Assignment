# Week 30: Advanced Web Concepts

Simple TypeScript practical assignments demonstrating **Reflection & Proxy**, **Memoization**, and **Immutable Data Structures**.

## Assignments

1. **Reflection & Proxy (`01-reflection-proxy.ts`)**
   - Demonstrates `Proxy` with `get` and `set` traps on a `student` object.
   - Uses `Reflect.get()` and `Reflect.set()` to safely forward default property operations and validate updates.

2. **Memoization (`02-memoization.ts`)**
   - Implements a reusable `memoize` helper backed by a `Map`.
   - Demonstrates recursive Fibonacci calculation and shows cache hits vs. fresh calculations.

3. **Immutable Data Structures (`03-immutability.ts`)**
   - Demonstrates updating objects with the spread operator (`...`) without mutating the original.
   - Demonstrates immutable array add, remove, and update operations.
   - Uses Immer's `produce()` to create an updated copy cleanly.

## Setup

Install dependencies:

```bash
npm install
```

## Running the Assignments

Run each assignment independently:

```bash
npm run assign1
npm run assign2
npm run assign3
```

Optional TypeScript type check:

```bash
npm run typecheck
```

## Key Concepts

- **Proxy & Reflect**: A `Proxy` intercepts operations (like reading or writing properties) on an object. `Reflect` provides standard methods (`Reflect.get`, `Reflect.set`) to perform the default object behavior inside traps.
- **Memoization**: Caching function results by input so repeated calls (or overlapping recursive subproblems like Fibonacci) return the stored result instead of recalculating.
- **Immutability**: Creating new copies of objects/arrays when making changes instead of mutating existing ones, preventing accidental side effects. Immer's `produce()` lets you write draft updates that result in a new immutable value.
