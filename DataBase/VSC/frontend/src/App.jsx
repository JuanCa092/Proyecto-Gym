import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

import DashboardHome from './pages/DashboardHome';
import { LoginPage } from './pages/LoginPage';
import { RegistrarUsuarioView } from './pages/PaginaRegistro';
import NotFoundPage from './pages/NotFoundPage';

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
      <Route
        path="/login"
        element={<LoginPage onNavigate={handleLoginNavigation} />}
      />
      <Route path="/registro" element={<RegistrarUsuarioView />} />
      <Route path="/register" element={<Navigate to="/registro" replace />} />
      <Route path="/inicio" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// Exportamos App para que main.jsx lo pueda renderizar
export default App;
