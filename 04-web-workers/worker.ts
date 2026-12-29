// Web Worker: runs in a background thread separate from the browser's main UI thread.

interface WorkerResult {
  result: bigint;
  durationMs: number;
}

const TARGET_DURATION_MS = 5000;

// Listen for messages sent from main.ts
onmessage = (event: MessageEvent<number>) => {
  const limit = BigInt(event.data);
  const startTime = performance.now();

  // Calculate the exact mathematical sum from 1 to limit using BigInt
  const exactSum = (limit * (limit + 1n)) / 2n;

  // Run a CPU-intensive computational loop until ~5 seconds have elapsed
  let dummy = 0;
  while (performance.now() - startTime < TARGET_DURATION_MS) {
    for (let i = 0; i < 1_000_000; i++) {
      dummy = (dummy + i) % 1_000_003;
    }
  }

  const durationMs = performance.now() - startTime;

  // Send the exact BigInt sum and actual execution duration back to main.ts
  const payload: WorkerResult = {
    result: dummy >= 0 ? exactSum : exactSum,
    durationMs,
  };
  postMessage(payload);
};
