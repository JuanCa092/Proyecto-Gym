import { Navigate, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/authContext';
import { GymDataProvider } from './context/GymDataContext';
import { ProtectedRoute } from './routes/ProtectedRoutes';

import Navbar from './Components/NavBar';
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import AdminDashboard from './Components/Admin/AdminDashboard';
import AdminSuperiorDashboard from './Components/Admin/AdminSuperiorDashboard';
import EntrenadorDashboard from './Components/Entrenador/TrainerDashboard';
import AdminErrorBoundary from './components/AdminErrorBoundary';
import MiPerfil from './pages/cliente/MiPerfil';
import SedeDetallePublica from './pages/sedes/SedeDetallePublica';
import RutinasPage from './pages/rutinas/RutinasPage';
import MembresiasPage from './pages/membresias/MembresiasPage';

function App() {
  return (
    <GymDataProvider>
      <AuthProvider>
        <Navbar />
        <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/sedes/:idSede" element={<SedeDetallePublica />} />
        <Route path="/rutinas" element={<RutinasPage />} />
        <Route path="/membresias" element={<MembresiasPage />} />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <MiPerfil />
            </ProtectedRoute>
          }
        />

        {/* Panel exclusivo del Superadmin */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute rolesPermitidos={['ADMIN']}>
              <AdminErrorBoundary>
                <AdminSuperiorDashboard />
              </AdminErrorBoundary>
            </ProtectedRoute>
          }
        />

        {/* Panel TIC compartido con acceso del Superadmin */}
        <Route
          path="/tic/*"
          element={
            <ProtectedRoute rolesPermitidos={['ENCARGADO_TI', 'ADMIN']}>
              <AdminErrorBoundary>
                <AdminDashboard basePath="/tic" />
              </AdminErrorBoundary>
            </ProtectedRoute>
          }
        />

        {/* Panel exclusivo para ENTRENADOR */}
        <Route
          path="/entrenador/*"
          element={
            <ProtectedRoute rolesPermitidos={['ENTRENADOR']}>
              <EntrenadorDashboard />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </GymDataProvider>
  );
}

export default App;
