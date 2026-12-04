<<<<<<< HEAD
import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

import ProtectedRoute from './routes/ProtectedRoutes';
// Esqueleto visual (sidebar + topbar) que comparten las paginas del dashboard
import DashboardLayout from './layouts/DashboardLayout';

// Paginas publicas y privadas de la aplicacion
import { LoginPage } from './pages/LoginPage';
=======
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

>>>>>>> d7f2ee8f24ba76ddd21d8ef70865236ef6060af3
import DashboardHome from './pages/DashboardHome';
import { LoginPage } from './pages/LoginPage';
import { RegistrarUsuarioView } from './pages/PaginaRegistro';
import NotFoundPage from './pages/NotFoundPage';
import TrainerDashboard from './Components/Entrenador/TrainerDashboard';
import AdminDashboard from './Components/Admin/AdminDashboard';
import { AuthProvider } from './context/authContext';
import {
  CLASES_INICIALES as ADMIN_CLASES_INICIALES,
  DURACIONES as ADMIN_DURACIONES,
  ENTRENADORES as ADMIN_ENTRENADORES,
  ESPECIALIDADES as ADMIN_ESPECIALIDADES,
  HORARIOS as ADMIN_HORARIOS,
  LOCALIDADES_BOGOTA as ADMIN_LOCALIDADES,
  NIVELES as ADMIN_NIVELES,
  SEDES_INICIALES as ADMIN_SEDES_INICIALES,
  USUARIOS_INICIALES as ADMIN_USUARIOS_INICIALES,
} from './mocks/adminData';

const ADMIN_PREVIEW_USER = {
  nombre: 'Admin',
  apellido: 'Demo',
  email: 'admin.demo@gymlocator.local',
};

const TRAINER_PREVIEW_CLASSES = [
  {
    id: 'class-1',
    name: 'Circuito HIIT',
    specialty: 'Funcional',
    description: 'Intervalos de fuerza y resistencia para todo el cuerpo.',
    schedule: 'Lun, Mié y Vie · 18:00',
    duration: '60 min',
    level: 'Intermedio',
    sede: 'Chapinero',
    clients: [
      { id: 'client-1', name: 'Valentina Ríos', email: 'valentina@example.com', phone: '300 555 0101' },
      { id: 'client-2', name: 'Samuel Peña', email: 'samuel@example.com', phone: '300 555 0102' },
    ],
    assignedRoutineId: 'routine-1',
  },
  {
    id: 'class-2',
    name: 'Fuerza Full Body',
    specialty: 'Musculación',
    description: 'Fundamentos de fuerza para tren superior e inferior.',
    schedule: 'Mar y Jue · 07:00',
    duration: '45 min',
    level: 'Principiante',
    sede: 'Usaquén',
    clients: [
      { id: 'client-3', name: 'Lucía Gómez', email: 'lucia@example.com', phone: '300 555 0103' },
    ],
  },
];

const TRAINER_PREVIEW_ROUTINES = [
  {
    id: 'routine-1',
    name: 'Circuito de resistencia',
    description: 'Bloques cortos de trabajo funcional.',
    specialty: 'Funcional',
    difficulty: 'Intermedio',
    duration: '45 min',
    steps: [{ name: 'Sentadilla', sets: 3, reps: '12', rest: '60 s', equipment: 'Peso corporal', description: 'Mantener la espalda recta.' }],
  },
  {
    id: 'routine-2',
    name: 'Fuerza inicial',
    description: 'Rutina básica para empezar a trabajar fuerza.',
    specialty: 'Musculación',
    difficulty: 'Principiante',
    duration: '30 min',
    steps: [{ name: 'Press de pecho', sets: 3, reps: '10', rest: '60 s', equipment: 'Mancuernas', description: 'Controlar el descenso.' }],
  },
];

const TRAINER_PREVIEW_SPECIALTIES = ['Funcional', 'Musculación', 'Yoga', 'CrossFit'];

function TrainerPreview() {
  const navigate = useNavigate();

  return (
    <TrainerDashboard
      trainer={{ name: 'Entrenador demo', specialty: 'Entrenamiento funcional' }}
      initialClasses={TRAINER_PREVIEW_CLASSES}
      initialRoutines={TRAINER_PREVIEW_ROUTINES}
      specialties={TRAINER_PREVIEW_SPECIALTIES}
      onNavigate={() => navigate('/login')}
    />
  );
}

function AdminPreview() {
  const [sedes, setSedes] = useState(ADMIN_SEDES_INICIALES);
  const [clases, setClases] = useState(ADMIN_CLASES_INICIALES);
  const [usuarios, setUsuarios] = useState(ADMIN_USUARIOS_INICIALES);
  const [cuentasCreadas, setCuentasCreadas] = useState([]);

  const crearSede = (sede) =>
    setSedes((actuales) => [
      ...actuales,
      { ...sede, id_sede: Date.now(), id_clases_asignadas: [] },
    ]);
  const actualizarSede = (sede) =>
    setSedes((actuales) =>
      actuales.map((actual) =>
        actual.id_sede === sede.id_sede
          ? { ...sede, id_clases_asignadas: actual.id_clases_asignadas ?? [] }
          : actual,
      ),
    );
  const guardarSede = (idSede, cambios) =>
    setSedes((actuales) =>
      actuales.map((sede) => (sede.id_sede === idSede ? { ...sede, ...cambios } : sede)),
    );
  const asignarClase = (idSede, idClase) =>
    setSedes((actuales) =>
      actuales.map((sede) =>
        sede.id_sede === idSede
          ? {
              ...sede,
              id_clases_asignadas: [...(sede.id_clases_asignadas ?? []), idClase],
            }
          : sede,
      ),
    );
  const quitarClase = (idSede, idClase) =>
    setSedes((actuales) =>
      actuales.map((sede) =>
        sede.id_sede === idSede
          ? {
              ...sede,
              id_clases_asignadas: (sede.id_clases_asignadas ?? []).filter((id) => id !== idClase),
            }
          : sede,
      ),
    );
  const crearClase = (clase) =>
    setClases((actuales) => [...actuales, { ...clase, id_clase: Date.now() }]);
  const actualizarClase = (clase) =>
    setClases((actuales) =>
      actuales.map((actual) => (actual.id_clase === clase.id_clase ? clase : actual)),
    );
  const crearCuenta = (cuenta) => {
    const cuentaRegistrada = {
      ...cuenta,
      id_usuario: Date.now(),
      fecha_creacion: new Date().toLocaleDateString('es-CO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };
    setCuentasCreadas((actuales) => [...actuales, cuentaRegistrada]);
    setUsuarios((actuales) => [
      ...actuales,
      {
        ...cuentaRegistrada,
        especializacion: cuentaRegistrada.especializaciones?.join(', '),
      },
    ]);
  };

  return (
    <AuthProvider demoUser={ADMIN_PREVIEW_USER}>
      <AdminDashboard
        basePath="/admin-preview"
        sedes={sedes}
        clases={clases}
        usuarios={usuarios}
        cuentasCreadas={cuentasCreadas}
        especialidades={ADMIN_ESPECIALIDADES}
        localidades={ADMIN_LOCALIDADES}
        horarios={ADMIN_HORARIOS}
        duraciones={ADMIN_DURACIONES}
        niveles={ADMIN_NIVELES}
        entrenadores={ADMIN_ENTRENADORES}
        onCrearSede={crearSede}
        onActualizarSede={actualizarSede}
        onGuardarSede={guardarSede}
        onAsignarClase={asignarClase}
        onQuitarClase={quitarClase}
        onCrearClase={crearClase}
        onActualizarClase={actualizarClase}
        onCrearCuenta={crearCuenta}
      />
    </AuthProvider>
  );
}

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
<<<<<<< HEAD
      {/* Ruta raiz: manda directo al login (si ya hay sesion,
          ProtectedRoute se encargara de dejarlo pasar al dashboard) */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Ruta publica: cualquiera puede entrar a /login */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/trainer" element={<TrainerPreview />} />
      <Route path="/admin-preview/*" element={<AdminPreview />} />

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
=======
      <Route path="/" element={<DashboardHome />} />
      <Route
        path="/login"
        element={<LoginPage onNavigate={handleLoginNavigation} />}
      />
      <Route path="/registro" element={<RegistrarUsuarioView />} />
      <Route path="/register" element={<Navigate to="/registro" replace />} />
      <Route path="/inicio" element={<Navigate to="/" replace />} />
>>>>>>> d7f2ee8f24ba76ddd21d8ef70865236ef6060af3
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

// Exportamos App para que main.jsx lo pueda renderizar
export default App;
