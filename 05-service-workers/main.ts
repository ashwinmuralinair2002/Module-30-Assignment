// Main thread: Service Worker registration and connection status

const connectionStatusEl = document.getElementById(
  "connection-status"
) as HTMLSpanElement;
const swStatusEl = document.getElementById("sw-status") as HTMLSpanElement;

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

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      // Register .ts in Vite dev mode and compiled .js in production
      const swUrl = import.meta.env.DEV
        ? "/service-worker.ts"
        : "/service-worker.js";
      const swOptions: RegistrationOptions = import.meta.env.DEV
        ? { type: "module" }
        : {};

      const registration = await navigator.serviceWorker.register(swUrl, swOptions);
      swStatusEl.textContent = "Registered (waiting for activation...)";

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
