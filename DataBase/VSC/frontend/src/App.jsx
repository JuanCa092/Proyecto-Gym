import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoutes';
import Navbar from './Components/NavBar';
import AdminDashboard from './Components/Admin/AdminDashboard';
import AdminSuperiorDashboard from './Components/Admin/AdminSuperiorDashboard';
import EntrenadorDashboard from './Components/Entrenador/TrainerDashboard';
import AdminErrorBoundary from './components/AdminErrorBoundary';
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import MiPerfil from './pages/cliente/MiPerfil';
import SedeDetallePublica from './pages/sedes/SedeDetallePublica';
import RutinasPage from './pages/rutinas/RutinasPage';
import MembresiasPage from './pages/membresias/MembresiasPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route path="/register" element={<Navigate to="/registro" replace />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/sedes/:idSede" element={<SedeDetallePublica />} />
        <Route path="/rutinas" element={<RutinasPage />} />
        <Route path="/membresias" element={<MembresiasPage />} />

        <Route element={<ProtectedRoute><Outlet /></ProtectedRoute>}>
          <Route path="/perfil" element={<MiPerfil />} />
        </Route>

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
        <Route
          path="/entrenador/*"
          element={
            <ProtectedRoute rolesPermitidos={['ENTRENADOR']}>
              <EntrenadorDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
