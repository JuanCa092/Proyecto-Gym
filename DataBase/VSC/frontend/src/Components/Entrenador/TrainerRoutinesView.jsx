import { useState } from "react";
import { Dumbbell, BarChart2, Plus, Clock, Pencil } from "lucide-react";
import { RoutineForm } from "./RoutineForm";
import { LEVEL_COLOR } from "./trainerConstants";

export function TrainerRoutinesView({
  routines = [],
  specialties = [],
  difficulties,
  durations,
  onSaveRoutine,
}) {
  const [showCreateForm, setShowCreate] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState(null);

  const handleOpenCreate = () => {
    setEditingRoutine(null);
    setShowCreate(true);
  };

  const handleOpenEdit = (routine) => {
    setEditingRoutine(routine);
    setShowCreate(true);
  };

  const handleCloseForm = () => {
    setShowCreate(false);
    setEditingRoutine(null);
  };

  const handleFormSave = async (routinePayload, isEditing) => {
    if (onSaveRoutine) {
      await onSaveRoutine(routinePayload, isEditing);
    }
    handleCloseForm();
  };

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl text-foreground mb-1">Mis Rutinas</h2>
            <p className="text-muted-foreground">
              {routines.length} rutinas creadas
            </p>
          </div>
          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-black px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Nueva Rutina
          </button>
        </div>

        {/* Formulario de creación / edición */}
        {showCreateForm && (
          <RoutineForm
            initialRoutine={editingRoutine}
            specialties={specialties}
            difficulties={difficulties}
            durations={durations}
            onSave={handleFormSave}
            onCancel={handleCloseForm}
          />
        )}

        {/* Tarjetas de rutinas */}
        {routines.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <BarChart2 className="w-8 h-8 text-primary" />
            </div>
            <p className="text-foreground mb-1">Sin rutinas creadas</p>
            <p className="text-muted-foreground text-sm">
              Crea la primera rutina para asignarla a tus clases.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routines.map((r) => (
              <div
                key={r.id}
                className="bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full">
                    {r.specialty}
                  </span>
                  <span
                    className={`text-xs border px-2.5 py-0.5 rounded-full ${
                      LEVEL_COLOR[r.difficulty] || ""
                    }`}
                  >
                    {r.difficulty}
                  </span>
                </div>
                <h4 className="text-foreground font-medium mb-2">{r.name}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">
                  {r.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-primary" />
                      {r.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Dumbbell className="w-3 h-3 text-primary" />
                      {r.steps?.length || 0} ejercicio
                      {(r.steps?.length || 0) !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <button
                    onClick={() => handleOpenEdit(r)}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary border border-border hover:border-primary/40 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    <Pencil className="w-3 h-3" /> Editar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}