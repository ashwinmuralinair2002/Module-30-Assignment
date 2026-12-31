// Main thread: UI updates and Web Worker messaging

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

const worker = new Worker(new URL("./worker.ts", import.meta.url), {
  type: "module",
});

let clickCount = 0;
const CALCULATION_LIMIT = 700_000_000;

worker.onmessage = (event: MessageEvent<WorkerResult>) => {
  const { result, durationMs } = event.data;
  statusEl.textContent = "Completed";
  resultEl.textContent = result.toLocaleString();
  durationEl.textContent = `${(durationMs / 1000).toFixed(2)} s (${durationMs.toFixed(0)} ms)`;
  startBtn.disabled = false;
};

startBtn.addEventListener("click", () => {
  statusEl.textContent = "Calculating in Web Worker...";
  resultEl.textContent = "Waiting...";
  durationEl.textContent = "Measuring...";
  startBtn.disabled = true;

  worker.postMessage(CALCULATION_LIMIT);
});

clickBtn.addEventListener("click", () => {
  clickCount += 1;
  counterEl.textContent = String(clickCount);
});
