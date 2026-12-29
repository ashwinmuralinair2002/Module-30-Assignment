// Functional Reactive Programming (FRP) Demo using RxJS

import { fromEvent, map, merge, scan, startWith } from "rxjs";

const counterEl = document.getElementById("counter") as HTMLSpanElement;
const incrementBtn = document.getElementById("increment-btn") as HTMLButtonElement;
const resetBtn = document.getElementById("reset-btn") as HTMLButtonElement;

// 1. Observe button clicks as Observable streams using fromEvent()
const increment$ = fromEvent(incrementBtn, "click").pipe(
  map(() => "increment" as const)
);

const reset$ = fromEvent(resetBtn, "click").pipe(
  map(() => "reset" as const)
);

// 2. Combine both streams, maintain state with scan(), and initialise with startWith()
const count$ = merge(increment$, reset$).pipe(
  scan((count, action) => (action === "reset" ? 0 : count + 1), 0),
  startWith(0)
);

// 3. Subscribe to update the DOM whenever the counter stream emits a new value
const subscription = count$.subscribe((count) => {
  counterEl.textContent = String(count);
});

// 4. Clean up the subscription when the page unloads
window.addEventListener("beforeunload", () => {
  subscription.unsubscribe();
});
