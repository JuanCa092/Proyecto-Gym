import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoutes';
import DashboardLayout from './layouts/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { RegistrarUsuarioView } from './pages/PaginaRegistro';
import DashboardHome from './pages/DashboardHome';
import NotFoundPage from './pages/NotFoundPage';
import RutinasPage from './pages/Rutrinas-Entrenamiento';

function App() {
  const navigate = useNavigate();

  const handleLoginNavigation = (page) => {
    if (page === 'register') {
      navigate('/registro');
    } else if (page === 'home') {
      navigate('/');
    }
  };

  return (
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
