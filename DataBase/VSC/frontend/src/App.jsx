import { Navigate, Route, Routes } from "react-router-dom";
import DashboardHome from "./pages/DashboardHome.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPages from "./pages/NotFoundPages.jsx";
import PlaceholderPage from "./pages/PlaceholderPage.jsx";
import DashboardLayout from "./Layouts/DashboardLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoutes.jsx";

function App() {
  return (
    <Routes>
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
    </Routes>
  );
}

export default App;
