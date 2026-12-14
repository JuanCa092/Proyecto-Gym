import { useState, useEffect } from "react";
import {
  LogOut,
  LayoutDashboard,
  Dumbbell,
  CalendarCheck,
  BarChart2,
  User,
  Menu,
} from "lucide-react";
import { TrainerOverview } from "./TrainerOverview";
import { TrainerClassesList } from "./TrainerClassesList";
import { TrainerClassDetail } from "./TrainerClassDetail";
import { TrainerRoutinesView } from "./TrainerRoutinesView";
import { DEFAULT_DIFFICULTIES, DEFAULT_DURATIONS } from "./trainerConstants";
import { useAuth } from "../../context/authContext";
import { useGymData } from "../../context/GymDataContext";
import { Link } from "react-router-dom";
import "./trainer-dashboard.css";

const EMPTY_CLASSES = [];
const EMPTY_ROUTINES = [];
const EMPTY_SPECIALTIES = [];

export function TrainerDashboard({
  onNavigate,
  trainer = null,
  initialClasses = EMPTY_CLASSES,
  initialRoutines = EMPTY_ROUTINES,
  specialties = EMPTY_SPECIALTIES,
  difficulties = DEFAULT_DIFFICULTIES,
  durations = DEFAULT_DURATIONS,
  onSaveRoutine,
  onAssignRoutine,
  onUnassignRoutine,
}) {
  const { usuario, cerrarSesion } = useAuth();
  const gym = useGymData();
  const [section, setSection] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);
  const rutinasContexto = gym.rutinas.map((rutina) => ({
    id: rutina.id_rutina,
    id_rutina: rutina.id_rutina,
    name: rutina.nombre,
    nombre: rutina.nombre,
    description: rutina.descripcion,
    descripcion: rutina.descripcion,
    specialty: rutina.categoria,
    categoria: rutina.categoria,
    difficulty: rutina.nivel,
    nivel: rutina.nivel,
    duration: `${rutina.duracion_min} min`,
    duracion_min: rutina.duracion_min,
    steps: (rutina.ejercicios || []).map((ejercicio) => ({
      name: ejercicio.nombre,
      sets: ejercicio.series || 3,
      reps: ejercicio.repeticiones || '',
      rest: ejercicio.descanso || '',
      equipment: ejercicio.equipamiento || '',
      description: ejercicio.descripcion || '',
      tip: ejercicio.tip || '',
    })),
    ejercicios: rutina.ejercicios || [],
  }));
  const especialidadesDisponibles = specialties.length > 0
    ? specialties
    : [...new Set([
        ...gym.clases.map((clase) => clase.especialidad),
        ...gym.rutinas.map((rutina) => rutina.categoria),
      ].filter(Boolean))];
  const clasesContexto = usuario?.rol === "ADMIN"
    ? gym.clases.map((clase) => ({
        id: clase.id_clase,
        name: clase.nombre,
        specialty: clase.especialidad,
        sede: gym.sedes.find((sede) => sede.id_clases_asignadas?.includes(clase.id_clase))?.nombre || "Todas las sedes",
        schedule: clase.horario,
        description: clase.descripcion,
        clients: [],
        assignedRoutineId: undefined,
      }))
    : initialClasses;
  const [classes, setClasses] = useState(clasesContexto);
  const [routines, setRoutines] = useState(rutinasContexto);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* Sincroniza estado cuando llegan datos asíncronos o desde archivos mock */
  useEffect(() => {
    setClasses(clasesContexto);
  }, [gym.clases, gym.sedes, usuario?.rol, initialClasses]);

  useEffect(() => {
    setRoutines(rutinasContexto);
  }, [gym.rutinas]);

  const trainerName = usuario?.nombre || trainer?.name || "Entrenador";
  const trainerSpecialty = trainer?.specialty || "Sin especialidad";
  const selectedClass = classes.find((c) => c.id === selectedId) ?? null;

  /* ── Navegación entre vistas ── */
  const handleSelectClass = (classId) => {
    setSelectedId(classId);
    setSection("clase-detalle");
  };

  const handleBackToClasses = () => {
    setSelectedId(null);
    setSection("clases");
  };

  /* ── Operaciones de datos ── */
  const handleSaveRoutine = async (routinePayload, isEditing) => {
    const duracion = Number.parseInt(String(routinePayload.duration).replace(/\D/g, ''), 10) || 45;
    const payloadContexto = {
      id_rutina: routinePayload.id_rutina || routinePayload.id,
      id_usuario: usuario?.id_usuario,
      nombre: routinePayload.name,
      categoria: routinePayload.specialty,
      nivel: routinePayload.difficulty,
      duracion_min: duracion,
      descripcion: routinePayload.description,
      ejercicios: (routinePayload.steps || []).map((paso) => ({
        nombre: paso.name,
        series: paso.sets,
        repeticiones: paso.reps,
        descanso: paso.rest,
        equipamiento: paso.equipment,
        descripcion: paso.description,
        tip: paso.tip,
      })),
      estado: 'activo',
    };
    if (isEditing) {
      gym.actualizarRutina(payloadContexto.id_rutina, payloadContexto);
    } else {
      gym.crearRutina(payloadContexto);
    }

    const savedRoutine = routinePayload;

    if (isEditing) {
      setRoutines((prev) =>
        prev.map((r) => (r.id === savedRoutine.id ? savedRoutine : r))
      );
    } else {
      setRoutines((prev) => [...prev, savedRoutine]);
    }
  };

  const handleAssignRoutine = async (classId, routineId) => {
    if (onAssignRoutine) {
      await onAssignRoutine(classId, routineId);
    }

    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, assignedRoutineId: routineId } : c
      )
    );
  };

  const handleUnassignRoutine = async (classId) => {
    if (onUnassignRoutine) {
      await onUnassignRoutine(classId);
    }

    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, assignedRoutineId: undefined } : c
      )
    );
  };

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", section: "dashboard" },
    { icon: CalendarCheck, label: "Mis Clases", section: "clases" },
    { icon: BarChart2, label: "Mis Rutinas", section: "rutinas" },
  ];

  const navTitle =
    section === "clase-detalle" && selectedClass
      ? selectedClass.name
      : menuItems.find(
          (m) =>
            m.section === section ||
            (section === "clase-detalle" && m.section === "clases")
        )?.label ?? "Panel Entrenador";

  const renderContent = () => {
    switch (section) {
      case "dashboard":
        return (
          <TrainerOverview
            trainerName={trainerName}
            trainerSpecialty={trainerSpecialty}
            classes={classes}
            routinesCount={routines.length}
            onSelectClass={handleSelectClass}
          />
        );
      case "clases":
        return (
          <TrainerClassesList
            classes={classes}
            onSelectClass={handleSelectClass}
          />
        );
      case "clase-detalle":
        return (
          <TrainerClassDetail
            selectedClass={selectedClass}
            routines={routines}
            onBack={handleBackToClasses}
            onAssignRoutine={handleAssignRoutine}
            onUnassignRoutine={handleUnassignRoutine}
          />
        );
      case "rutinas":
        return (
          <TrainerRoutinesView
            routines={routines}
            specialties={especialidadesDisponibles}
            difficulties={difficulties}
            durations={durations}
            onSaveRoutine={handleSaveRoutine}
            onDeleteRoutine={(id) => {
              if (window.confirm('¿Eliminar esta rutina?')) gym.eliminarRutina(id)
            }}
          />
        );
      default:
        return null;
    }
  };

  const handleLogout = () => {
    cerrarSesion();
    onNavigate("home");
  };

  return (
      <div className="trainer-dashboard-shell d-flex min-vh-100 w-100">
        <aside className={`d-flex flex-column border-end ${sidebarOpen ? "is-open" : "is-closed"}`}>
          <div className="border-bottom p-3">
            <div className="d-flex align-items-center gap-2">
              <div className="gym-trainer-icon d-flex align-items-center justify-content-center rounded">
                <Dumbbell size={18} />
              </div>
              <span className="fs-5 fw-semibold">Entrenador</span>
            </div>
          </div>

          <nav className="flex-grow-1 p-3">
            {menuItems.map((item) => {
              const isActive =
                section === item.section ||
                (section === "clase-detalle" &&
                  item.section === "clases");
              return (
                <button
                  type="button"
                  key={item.label}
                  data-active={isActive}
                  onClick={() => {
                    setSelectedId(null);
                    setSection(item.section);
                    setSidebarOpen(false);
                  }}
                  className={`d-flex w-100 align-items-center gap-3 rounded px-3 py-2 text-start ${isActive ? "active" : ""}`}
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-top p-3">
            {usuario?.rol === "ADMIN" && (
              <div className="d-grid gap-2 mb-3">
                <Link to="/" className="btn btn-sm btn-outline-light">Vista Cliente</Link>
                <Link to="/admin" className="btn btn-sm btn-warning">Panel Admin</Link>
                <Link to="/entrenador" className="btn btn-sm btn-outline-warning">Panel Entrenador</Link>
              </div>
            )}
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="gym-trainer-avatar d-flex align-items-center justify-content-center rounded-circle">
                <User size={16} />
              </div>
              <div className="flex-grow-1 gl-min-w-0">
                <p className="small text-truncate mb-1">{`${usuario?.nombre || 'Usuario'} ${usuario?.apellido || ''}`.trim()}</p>
                <p className="small text-secondary mb-1">{usuario?.email || trainerSpecialty}</p>
                <span className="badge gym-location-badge">{usuario?.rol || 'ENTRENADOR'}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="d-flex w-100 align-items-center justify-content-center rounded border px-3 py-2"
            >
              <LogOut size={16} className="me-2" />
              Cerrar Sesión
            </button>
          </div>
        </aside>

        {sidebarOpen && (
          <button
            type="button"
            aria-label="Cerrar menú"
            className="trainer-sidebar-backdrop d-lg-none"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex-grow-1 d-flex flex-column gl-min-w-0">
          <nav className="border-bottom">
            <div className="px-4 py-3 d-flex align-items-center gap-3">
              <button
                type="button"
                aria-label={sidebarOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={sidebarOpen}
                onClick={() => setSidebarOpen((open) => !open)}
                className="btn text-primary d-lg-none"
              >
                <Menu size={20} />
              </button>
              <Dumbbell size={20} className="text-primary" />
              <h1 className="h3 text-primary fw-semibold text-truncate mb-0">
                {navTitle}
              </h1>
            </div>
          </nav>

          {renderContent()}
        </div>
      </div>
  );
}

export default TrainerDashboard;