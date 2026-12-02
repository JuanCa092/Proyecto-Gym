import { Routes, Route, Outlet, Navigate } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import Navbar from '../components/Navbar'

import HomePage from '../page/HomePage'
import LoginPage from '../page/LoginPage'
import RegisterPage from '../page/RegisterPage'
import ProfilePage from '../page/ProfilePage'
import RutinasPage from '../page/RutinasPage'
import GymDetail from '../page/GymDetail'
import AdminDashboard from '../page/AdminDashboard'
import TrainerDashboard from '../page/TrainerDashboard'

// Layout con Navbar para las páginas públicas y de cliente
function MainLayout() {
  return (
    <div className="min-vh-100">
      <Navbar />
      <Outlet />
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* Páginas sin Navbar */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Páginas con Navbar */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/sedes/:idSede" element={<GymDetail />} />
        <Route path="/rutinas" element={<RutinasPage />} />

        {/* Cualquier usuario autenticado (CLIENTE y roles que pueden ver la vista de cliente) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/perfil" element={<ProfilePage />} />
        </Route>
      </Route>

      {/* Paneles por rol (sin Navbar, como en el diseño) */}
      <Route element={<ProtectedRoute roles={['ADMIN']} />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>

      <Route element={<ProtectedRoute roles={['ENTRENADOR']} />}>
        <Route path="/entrenador" element={<TrainerDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}