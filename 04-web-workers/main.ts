// Main thread: handles UI updates and delegates heavy work to the Web Worker.

interface WorkerResult {
  result: bigint;
  durationMs: number;
}

const startBtn = document.getElementById("start-btn") as HTMLButtonElement;
const clickBtn = document.getElementById("click-btn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLSpanElement;
const resultEl = document.getElementById("result") as HTMLSpanElement;
const durationEl = document.getElementById("duration") as HTMLSpanElement;
const counterEl = document.getElementById("counter") as HTMLSpanElement;

// Create a Web Worker using the Worker constructor
const worker = new Worker(new URL("./worker.ts", import.meta.url), {
  type: "module",
});

let clickCount = 0;
const CALCULATION_LIMIT = 700_000_000;

// Receive the exact BigInt result and execution duration from the worker
worker.onmessage = (event: MessageEvent<WorkerResult>) => {
  const { result, durationMs } = event.data;
  statusEl.textContent = "Completed";
  resultEl.textContent = result.toLocaleString();
  durationEl.textContent = `${(durationMs / 1000).toFixed(2)} s (${durationMs.toFixed(0)} ms)`;
  startBtn.disabled = false;
};

// Start the heavy calculation in the background worker
startBtn.addEventListener("click", () => {
  statusEl.textContent = "Calculating in Web Worker...";
  resultEl.textContent = "Waiting...";
  durationEl.textContent = "Measuring...";
  startBtn.disabled = true;

  // Send the calculation limit to the worker
  worker.postMessage(CALCULATION_LIMIT);
});

// Increment the UI counter to show the main thread stays responsive
clickBtn.addEventListener("click", () => {
  clickCount += 1;
  counterEl.textContent = String(clickCount);
});
