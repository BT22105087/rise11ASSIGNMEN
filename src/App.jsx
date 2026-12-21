import { Navigate, Route, Routes } from "react-router-dom"
import Dashboard from "./components/Dashboard"
import HomePage from "./components/HomePage"
import CenterArea from "./components/CenterArea"
import MyCasesPage from "./pages/MyCasesPage"
import ActivitiesPage from "./pages/ActivitiesPage"
import CalendarPage from "./pages/CalendarPage"
import FilesPage from "./pages/FilesPage"
import OpenDisputePage from "./pages/OpenDisputePage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<CenterArea />} />
        <Route path="my-cases" element={<MyCasesPage />} />
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="files" element={<FilesPage />} />
        <Route path="open-dispute" element={<OpenDisputePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}



