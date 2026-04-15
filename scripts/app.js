const statusElement = document.getElementById("pwa-status");

function updateStatus(message, isError = false) {
  if (!statusElement) return;
  statusElement.textContent = message;
  if (isError) {
    statusElement.style.borderColor = "rgba(239, 68, 68, 0.35)";
    statusElement.style.background = "rgba(239, 68, 68, 0.14)";
    statusElement.style.color = "#fee2e2";
  }
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("./service-worker.js");
      updateStatus("Offline support is active. SmartRent is ready.");
    } catch (error) {
      console.error("Service worker registration failed:", error);
      updateStatus("Could not enable offline mode. Check console for details.", true);
    }
  });
} else {
  updateStatus("This browser does not support service workers.", true);
}
