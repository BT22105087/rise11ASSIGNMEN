import { Navigate, Route, Routes } from "react-router-dom"
import Dashboard from "./components/Dashboard"
import HomePage from "./components/HomePage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}



