<<<<<<< HEAD
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPages from "./pages/NotFoundPages.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import DashboardLayout from "./Layouts/DashboardLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoutes.jsx";
=======
import { Navigate, Route, Routes } from 'react-router-dom';
>>>>>>> fa7d5fef7534b146b747a7915a32a3d1e7d062fc

import ProtectedRoute from './routes/ProtectedRoutes';
// Esqueleto visual (sidebar + topbar) que comparten las paginas del dashboard
import DashboardLayout from './layouts/DashboardLayout';

// Paginas publicas y privadas de la aplicacion
import LoginPage from './pages/LoginPage';
import DashboardHome from './pages/DashboardHome';
import UsuariosPage from './pages/UsuariosPage';
import CategoriasPage from './pages/CategoriasPage';
import SubcategoriasPage from './pages/SubcategoriasPage';
import ProductosPage from './pages/ProductosPage';
import NotFoundPage from './pages/NotFoundPage';

// Componente raiz: se renderiza dentro de <BrowserRouter> (ver main.jsx)
function App() {
  return (
    <Routes>
<<<<<<< HEAD
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="usuarios" element={<PlaceholderPage titulo="Usuarios" />} />
          <Route path="categorias" element={<PlaceholderPage titulo="Categorías" />} />
          <Route path="subcategorias" element={<PlaceholderPage titulo="Subcategorías" />} />
          <Route path="productos" element={<PlaceholderPage titulo="Productos" />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPages />} />
=======
      {/* Ruta raiz: manda directo al login (si ya hay sesion,
          ProtectedRoute se encargara de dejarlo pasar al dashboard) */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Ruta publica: cualquiera puede entrar a /login */}
      <Route path="/login" element={<LoginPage />} />

      {/* Grupo de rutas PROTEGIDAS: todo lo que este dentro de este
          <Route> solo se muestra si ProtectedRoute confirma que hay
          sesion activa; si no, redirige a /login. */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* index = lo que se muestra en exactamente "/dashboard" */}
          <Route index element={<DashboardHome />} />
          <Route path="usuarios" element={<UsuariosPage />} />
          
          
          <Route path="categorias" element={<CategoriasPage />} />
          <Route path="subcategorias" element={<SubcategoriasPage />} />
          <Route path="productos" element={<ProductosPage />} />
        </Route>
      </Route>

      {/* Cualquier otra URL que no coincida con las anteriores */}
      <Route path="*" element={<NotFoundPage />} />
>>>>>>> fa7d5fef7534b146b747a7915a32a3d1e7d062fc
    </Routes>
  );
}

// Exportamos App para que main.jsx lo pueda renderizar
export default App;