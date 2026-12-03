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
  const [section, setSection] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);
  const [classes, setClasses] = useState(initialClasses);
  const [routines, setRoutines] = useState(initialRoutines);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* Sincroniza estado cuando llegan datos asíncronos o desde archivos mock */
  useEffect(() => {
    setClasses(initialClasses);
  }, [initialClasses]);

  useEffect(() => {
    setRoutines(initialRoutines);
  }, [initialRoutines]);

  const trainerName = trainer?.name || "Entrenador";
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
    const savedRoutine = onSaveRoutine
      ? (await onSaveRoutine(routinePayload, isEditing)) || routinePayload
      : routinePayload;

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
            specialties={specialties}
            difficulties={difficulties}
            durations={durations}
            onSaveRoutine={handleSaveRoutine}
          />
        );
      default:
        return null;
    }
  };

  return (
      <div className="trainer-dashboard-shell flex min-h-screen w-full">
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 border-r border-slate-800 transition-transform lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="border-b border-slate-800 p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg text-white font-semibold">
                Entrenador
              </span>
            </div>
          </div>

          <nav className="flex-1 p-3">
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
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-slate-300 hover:bg-slate-800 hover:text-white ${isActive ? "bg-primary text-black" : ""}`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-800 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{trainerName}</p>
                <p className="text-xs text-slate-400">{trainerSpecialty}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="flex w-full items-center justify-center rounded-md bg-slate-800 px-3 py-2 text-white hover:bg-slate-700"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Cerrar Sesión
            </button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-w-0">
          <nav className="bg-gradient-to-r from-zinc-900 to-zinc-800 border-b border-primary/20">
            <div className="px-6 py-4 flex items-center gap-4">
              <button
                type="button"
                aria-label="Abrir menú"
                onClick={() => setSidebarOpen((open) => !open)}
                className="text-primary hover:bg-primary/10 lg:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Dumbbell className="w-5 h-5 text-primary" />
              <h1 className="text-2xl text-primary font-semibold truncate">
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