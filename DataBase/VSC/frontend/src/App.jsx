<<<<<<< HEAD
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoutes';
import DashboardLayout from './layouts/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { RegistrarUsuarioView } from './pages/PaginaRegistro';
import DashboardHome from './pages/DashboardHome';
import NotFoundPage from './pages/NotFoundPage';
import RutinasPage from './pages/Rutrinas-Entrenamiento';
=======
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
>>>>>>> 91e818deba04f2d5dc51508bbd700db716661172

function App() {
  return (
<<<<<<< HEAD
    <Routes>
      <Route path="/" element={<DashboardHome />} />
      <Route path="/rutinas" element={<RutinasPage />} />
      <Route
        path="/login"
        element={<LoginPage onNavigate={handleLoginNavigation} />}
      />
      <Route path="/registro" element={<RegistrarUsuarioView />} />
      <Route path="/register" element={<Navigate to="/registro" replace />} />
      <Route path="/inicio" element={<Navigate to="/" replace />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
=======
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
>>>>>>> 91e818deba04f2d5dc51508bbd700db716661172
