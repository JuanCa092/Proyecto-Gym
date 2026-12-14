import { useState } from "react";
import { Dumbbell, BarChart2, Plus, Clock, Pencil, Trash2 } from "lucide-react";
import { RoutineForm } from "./RoutineForm";

export function TrainerRoutinesView({
  routines = [],
  specialties = [],
  difficulties,
  durations,
  onSaveRoutine,
  onDeleteRoutine,
}) {
  const [showCreateForm, setShowCreate] = useState(false);
  const [editingRoutine, setEditingRoutine] = useState(null);
  const [detalleRutina, setDetalleRutina] = useState(null);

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
      <div className="trainer-routines-content max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl text-foreground mb-1">Mis Rutinas</h2>
            <p className="text-muted-foreground">
              {routines.length} rutinas creadas
            </p>
          </div>
          <button
            onClick={handleOpenCreate}
            className="trainer-routines-create-button flex items-center gap-2 bg-primary hover:bg-primary/90 text-black px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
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
          <div className="trainer-routines-grid">
            {routines.map((r) => (
              <div
                key={r.id}
                className="trainer-routine-card bg-card border border-border rounded-2xl p-5 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className="trainer-routine-tag trainer-routine-specialty">
                    {r.specialty}
                  </span>
                  <span
                    className="trainer-routine-tag trainer-routine-level"
                    data-level={r.difficulty}
                  >
                    {r.difficulty}
                  </span>
                </div>
                <h4 className="trainer-routine-title text-foreground font-medium mb-2">{r.name}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">
                  {r.description}
                </p>
                {r.ejercicios?.length > 0 && (
                  <button
                    type="button"
                    className="trainer-routine-exercises-button mb-3"
                    onClick={() =>
                      setDetalleRutina(
                        detalleRutina &&
                          (detalleRutina.id_rutina ?? detalleRutina.id) ===
                            (r.id_rutina ?? r.id)
                          ? null
                          : r
                      )
                    }
                  >
                    {detalleRutina &&
                    (detalleRutina.id_rutina ?? detalleRutina.id) ===
                      (r.id_rutina ?? r.id)
                      ? "Ocultar detalle"
                      : "Ver ejercicios"}
                  </button>
                )}
                {detalleRutina &&
                  (detalleRutina.id_rutina ?? detalleRutina.id) ===
                    (r.id_rutina ?? r.id) && (
                  <div className="trainer-routine-exercises p-3 mb-3">
                    {(detalleRutina.ejercicios || []).map((ejercicio, index) => (
                      <p className="small mb-1" key={`${ejercicio.nombre}-${index}`}>
                        <strong>{ejercicio.nombre}</strong>
                        {ejercicio.series ? ` · ${ejercicio.series} series` : ''}
                        {ejercicio.repeticiones ? ` · ${ejercicio.repeticiones}` : ''}
                      </p>
                    ))}
                  </div>
                )}
                <div className="trainer-routine-actions">
                  <div className="trainer-routine-metrics flex flex-wrap gap-2 text-xs text-muted-foreground">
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
                    className="trainer-routine-action-button trainer-routine-edit-button"
                  >
                    <Pencil className="w-3 h-3" /> Editar
                  </button>
                  {onDeleteRoutine && (
                    <button
                      type="button"
                      onClick={() => onDeleteRoutine(r.id_rutina || r.id)}
                      className="trainer-routine-action-button trainer-routine-delete-button"
                    >
                      <Trash2 size={14} /> <span>Eliminar</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}