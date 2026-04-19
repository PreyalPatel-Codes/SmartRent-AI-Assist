import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import "./index.css"

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return

  window.addEventListener("load", async () => {
    const base = import.meta.env.BASE ?? "/"
    const baseWithSlash = base.endsWith("/") ? base : `${base}/`
    const url = `${baseWithSlash}service-worker.js`
    try {
      await navigator.serviceWorker.register(url)
    } catch (e) {
      console.error("Service worker registration failed:", e)
    }
  })
}

registerServiceWorker()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
