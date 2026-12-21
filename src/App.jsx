import Login from './pages/Login'
import Students from './pages/Students'
import Sidebar from './components/layout/Sidebar'
import Instructors from './pages/Instructors'
import Courses from './pages/Courses'
import Vehicles from './pages/Vehicles'
import Payments from './pages/Payments'
import Reports from './pages/Reports'
import Dashboard from './pages/Dashboard'
import Settings from './pages/Settings'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

function App() {

  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  return (
    <div className="flex min-h-screen">

      {!isLoginPage && <Sidebar />}

      <main className="flex-1">

        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/students" element={<Students />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>

      </main>

    </div>
  )
}

export default App