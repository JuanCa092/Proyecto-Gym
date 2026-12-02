import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoutes';
// Esqueleto visual (sidebar + topbar) que comparten las paginas del dashboard
import DashboardLayout from './layouts/DashboardLayout';

// Paginas publicas y privadas de la aplicacion
import { LoginPage } from './pages/LoginPage';
import DashboardHome from './pages/DashboardHome';
import NotFoundPage from './pages/NotFoundPage';
import RutinasPage from './pages/Rutrinas-Entrenamiento';

// Componente raiz: se renderiza dentro de <BrowserRouter> (ver main.jsx)
function App() {
  return (
    <Routes>
      {/* Página principal de rutinas */}
      <Route path="/" element={<RutinasPage />} />
      <Route path="/rutinas" element={<RutinasPage />} />

      {/* Ruta publica: cualquiera puede entrar a /login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Grupo de rutas PROTEGIDAS: todo lo que este dentro de este
          <Route> solo se muestra si ProtectedRoute confirma que hay
          sesion activa; si no, redirige a /login. */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* index = lo que se muestra en exactamente "/dashboard" */}
          <Route index element={<DashboardHome />} />
        </Route>
      </Route>

      {/* Cualquier otra URL que no coincida con las anteriores */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// Exportamos App para que main.jsx lo pueda renderizar
export default App;