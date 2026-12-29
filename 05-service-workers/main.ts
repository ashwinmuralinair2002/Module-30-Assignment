// Main thread: registers the Service Worker and tracks online/offline status.

const connectionStatusEl = document.getElementById(
  "connection-status"
) as HTMLSpanElement;
const swStatusEl = document.getElementById("sw-status") as HTMLSpanElement;

// Update the connection status message
function updateConnectionStatus() {
  if (navigator.onLine) {
    connectionStatusEl.textContent = "Online";
  } else {
    connectionStatusEl.textContent = "Offline (serving from cache if available)";
  }
}

updateConnectionStatus();
window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

// Register the Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      // In Vite dev mode, register the TypeScript file as a module;
      // in production build, register the compiled /service-worker.js.
      const swUrl = import.meta.env.DEV
        ? "/service-worker.ts"
        : "/service-worker.js";
      const swOptions: RegistrationOptions = import.meta.env.DEV
        ? { type: "module" }
        : {};

      const registration = await navigator.serviceWorker.register(swUrl, swOptions);
      swStatusEl.textContent = "Registered (waiting for activation...)";

      // Check if a Service Worker is already active or becomes active
      const trackState = (worker: ServiceWorker | null) => {
        if (!worker) return;
        if (worker.state === "activated") {
          swStatusEl.textContent = "Registered and Active";
          return;
        }
        worker.addEventListener("statechange", () => {
          if (worker.state === "activated") {
            swStatusEl.textContent = "Registered and Active";
          }
        });
      };

      if (registration.active) {
        swStatusEl.textContent = "Registered and Active";
      } else {
        trackState(registration.installing || registration.waiting);
      }
    } catch (error) {
      swStatusEl.textContent = `Registration failed: ${(error as Error).message}`;
    }
  });
} else {
  swStatusEl.textContent = "Service Workers are not supported in this browser.";
}
