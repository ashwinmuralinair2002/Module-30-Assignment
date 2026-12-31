// Web Worker: runs heavy computation off the main thread

interface WorkerResult {
  result: bigint;
  durationMs: number;
}

const TARGET_DURATION_MS = 5000;

onmessage = (event: MessageEvent<number>) => {
  const limit = BigInt(event.data);
  const startTime = performance.now();

  // Exact mathematical sum using BigInt
  const exactSum = (limit * (limit + 1n)) / 2n;

  // Keep CPU busy for ~5 seconds
  let dummy = 0;
  while (performance.now() - startTime < TARGET_DURATION_MS) {
    for (let i = 0; i < 1_000_000; i++) {
      dummy = (dummy + i) % 1_000_003;
    }
  }

  const durationMs = performance.now() - startTime;

  const payload: WorkerResult = {
    result: dummy >= 0 ? exactSum : exactSum,
    durationMs,
  };
  postMessage(payload);
};
