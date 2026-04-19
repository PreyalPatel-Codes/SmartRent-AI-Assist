import { BrowserRouter, Route, Routes } from "react-router-dom"
import DashboardPage from "./app/Dashboard"

function routerBasename() {
  const b = import.meta.env.BASE ?? "/"
  if (b === "/" || b === "./") return undefined
  return b.endsWith("/") ? b.slice(0, -1) : b
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename()}>
      <Routes>
        <Route path="*" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  )
}
