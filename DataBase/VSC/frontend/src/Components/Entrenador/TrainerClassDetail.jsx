
import { useState } from "react";
import {
  Dumbbell,
  BarChart2,
  Users,
  User,
  ArrowLeft,
  Plus,
  X,
  Clock,
  MapPin,
  Trash2,
  BookOpen,
  AlertCircle,
} from "lucide-react";

export function TrainerClassDetail({
  selectedClass,
  routines = [],
  onBack,
  onAssignRoutine,
  onUnassignRoutine,
}) {
  const [showAssignPicker, setShowAssign] = useState(false);
  const [assignError, setAssignError] = useState("");

  if (!selectedClass) return null;

  const clients = selectedClass.clients || [];
  const assignedRoutine = selectedClass.assignedRoutineId
    ? routines.find((r) => r.id === selectedClass.assignedRoutineId)
    : null;

  const compatibleRoutines = routines.filter(
    (r) => r.specialty === selectedClass.specialty
  );

  const handleAssign = async (routineId) => {
    const routine = routines.find((r) => r.id === routineId);
    if (!routine) return;

    if (routine.specialty !== selectedClass.specialty) {
      setAssignError(
        `"${routine.name}" es de ${routine.specialty} pero la clase es de ${selectedClass.specialty}.`
      );
      return;
    }

    if (onAssignRoutine) {
      await onAssignRoutine(selectedClass.id, routineId);
    }

    setAssignError("");
    setShowAssign(false);
  };

  const handleUnassign = async () => {
    if (onUnassignRoutine) {
      await onUnassignRoutine(selectedClass.id);
    }
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Volver */}
        <button
          type="button"
          onClick={() => {
            setShowAssign(false);
            setAssignError("");
            onBack();
          }}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver a Clases
        </button>

        {/* Encabezado */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full mb-2">
              {selectedClass.specialty}
            </span>
            <h2 className="text-3xl text-foreground">{selectedClass.name}</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {selectedClass.description}
            </p>
          </div>
        </div>

        {/* Pills informativas */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { icon: Clock, val: selectedClass.schedule, color: "text-primary" },
            { icon: Clock, val: selectedClass.duration, color: "text-primary" },
            { icon: MapPin, val: selectedClass.sede, color: "text-blue-400" },
            {
              icon: BarChart2,
              val: selectedClass.level,
              color: "text-primary",
            },
          ]
            .filter((item) => Boolean(item.val))
            .map(({ icon: Icon, val, color }, idx) => (
              <span
                key={`${val}-${idx}`}
                className="flex items-center gap-1.5 text-xs bg-card border border-border text-muted-foreground px-3 py-1.5 rounded-full"
              >
                <Icon className={`w-3 h-3 ${color}`} />
                {val}
              </span>
            ))}
        </div>

        {/* Clientes inscritos */}
        <div className="bg-card border border-border rounded-2xl mb-6 overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              <h3 className="text-foreground">Clientes inscritos</h3>
            </div>
            <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full">
              {clients.length} {clients.length === 1 ? "cliente" : "clientes"}
            </span>
          </div>

          {clients.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-6">
              No hay clientes inscritos en esta clase.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center gap-4 px-5 py-3"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground text-sm font-medium">
                      {client.name}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {client.email}
                    </p>
                  </div>
                  <p className="text-muted-foreground text-xs shrink-0 hidden sm:block">
                    {client.phone}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rutina asignada */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden mb-2">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-primary" />
              <h3 className="text-foreground">Rutina asignada</h3>
            </div>
            <button
              onClick={() => {
                setShowAssign(true);
                setAssignError("");
              }}
              className="flex items-center gap-1.5 text-xs bg-primary hover:bg-primary/90 text-black px-3 py-1.5 rounded-lg transition-colors font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              {assignedRoutine ? "Cambiar rutina" : "Asignar rutina"}
            </button>
          </div>

          {/* Selector de rutina */}
          {showAssignPicker && (
            <div className="p-5 border-b border-border bg-muted/20">
              <div className="flex items-center justify-between mb-3">
                <p className="text-foreground text-sm font-medium flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  Elige una rutina de{" "}
                  <strong className="text-primary">
                    {selectedClass.specialty}
                  </strong>
                </p>
                <button
                  type="button"
                  aria-label="Cerrar selector de rutinas"
                  onClick={() => {
                    setShowAssign(false);
                    setAssignError("");
                  }}
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              </div>

              {assignError && (
                <div className="flex items-start gap-2 bg-destructive/10 border border-destructive/30 rounded-xl px-4 py-2.5 mb-3">
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  <p className="text-destructive text-xs">{assignError}</p>
                </div>
              )}

              {compatibleRoutines.length === 0 ? (
                <div className="text-center py-6">
                  <Dumbbell className="w-6 h-6 text-muted-foreground/40 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">
                    No tienes rutinas de{" "}
                    <strong>{selectedClass.specialty}</strong>. Crea una en
                    "Mis Rutinas".
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {compatibleRoutines.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => handleAssign(r.id)}
                      className="trainer-class-routine-option w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all group"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-foreground text-sm font-medium">
                          {r.name}
                        </p>
                        <div className="flex gap-3 mt-0.5">
                          <span className="text-muted-foreground text-xs">
                            {r.difficulty}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {r.duration}
                          </span>
                          <span className="text-muted-foreground text-xs">
                            {r.steps?.length || 0} ejercicio
                            {(r.steps?.length || 0) !== 1 ? "s" : ""}
                          </span>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Rutina actual */}
          <div className="p-5">
            {assignedRoutine ? (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-foreground font-medium">
                      {assignedRoutine.name}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {assignedRoutine.difficulty} · {assignedRoutine.duration}{" "}
                      · {assignedRoutine.steps?.length || 0} ejercicios
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Quitar rutina asignada"
                    onClick={handleUnassign}
                    className="trainer-routine-icon-button w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {assignedRoutine.description}
                </p>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm text-center py-4">
                No hay rutina asignada a esta clase.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}