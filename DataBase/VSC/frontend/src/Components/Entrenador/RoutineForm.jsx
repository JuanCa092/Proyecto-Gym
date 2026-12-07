import { useState, useEffect } from "react";
import { Plus, X, Check, Trash2, Pencil } from "lucide-react";
import { DEFAULT_DIFFICULTIES, DEFAULT_DURATIONS } from "./trainerConstants";

const emptyStep = () => ({
  name: "",
  sets: "3",
  reps: "12",
  rest: "60 s",
  equipment: "",
  description: "",
  tip: "",
});

const emptyRoutine = () => ({
  name: "",
  description: "",
  specialty: "",
  difficulty: "Intermedio",
  duration: "45 min",
  steps: [emptyStep()],
});

export function RoutineForm({
  initialRoutine = null,
  specialties = [],
  difficulties = DEFAULT_DIFFICULTIES,
  durations = DEFAULT_DURATIONS,
  onSave,
  onCancel,
}) {
  const [routineForm, setRoutineForm] = useState(emptyRoutine());
  const [formErrors, setFormErrors] = useState({});

  const isEditing = Boolean(initialRoutine);

  useEffect(() => {
    if (initialRoutine) {
      setRoutineForm({
        name: initialRoutine.name,
        description: initialRoutine.description,
        specialty: initialRoutine.specialty,
        difficulty: initialRoutine.difficulty,
        duration: initialRoutine.duration,
        steps:
          initialRoutine.steps && initialRoutine.steps.length > 0
            ? initialRoutine.steps.map((s) => ({
                name: s.name,
                sets: String(s.sets),
                reps: s.reps,
                rest: s.rest,
                equipment: s.equipment,
                description: s.description,
                tip: s.tip || "",
              }))
            : [emptyStep()],
      });
    } else {
      setRoutineForm(emptyRoutine());
    }
    setFormErrors({});
  }, [initialRoutine]);

  const updateStep = (idx, key, val) => {
    setRoutineForm((f) => {
      const steps = [...f.steps];
      steps[idx] = { ...steps[idx], [key]: val };
      return { ...f, steps };
    });
  };

  const addStep = () => {
    if (routineForm.steps.length < 4) {
      setRoutineForm((f) => ({ ...f, steps: [...f.steps, emptyStep()] }));
    }
  };

  const removeStep = (idx) => {
    if (routineForm.steps.length > 1) {
      setRoutineForm((f) => ({
        ...f,
        steps: f.steps.filter((_, i) => i !== idx),
      }));
    }
  };

  const validateRoutine = () => {
    const errors = {};
    if (!routineForm.name.trim()) errors.name = "Nombre obligatorio";
    if (!routineForm.description.trim())
      errors.description = "Descripción obligatoria";
    if (!routineForm.specialty) errors.specialty = "Especialidad obligatoria";

    routineForm.steps.forEach((s, i) => {
      if (!s.name.trim())
        errors[`step_${i}_name`] = "Nombre del ejercicio obligatorio";
      if (!s.equipment.trim()) errors[`step_${i}_equip`] = "Equipo obligatorio";
      if (!s.description.trim())
        errors[`step_${i}_desc`] = "Descripción obligatoria";
    });

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateRoutine()) return;

    const routinePayload = {
      id: initialRoutine?.id ?? `tr-${Date.now()}`,
      name: routineForm.name,
      description: routineForm.description,
      specialty: routineForm.specialty,
      difficulty: routineForm.difficulty,
      duration: routineForm.duration,
      steps: routineForm.steps.map((s) => ({
        name: s.name,
        sets: Number(s.sets),
        reps: s.reps,
        rest: s.rest,
        equipment: s.equipment,
        description: s.description,
        tip: s.tip,
      })),
    };

    if (onSave) {
      await onSave(routinePayload, isEditing);
    }
  };

  const fe = (key) =>
    formErrors[key] ? (
      <span className="text-destructive text-xs">{formErrors[key]}</span>
    ) : null;

  return (
    <div className="bg-card border-2 border-primary/30 rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-foreground flex items-center gap-2">
          {isEditing ? (
            <>
              <Pencil className="w-5 h-5 text-primary" /> Editar rutina
            </>
          ) : (
            <>
              <Plus className="w-5 h-5 text-primary" /> Crear nueva rutina
            </>
          )}
        </h3>
        <button onClick={onCancel} type="button">
          <X className="w-5 h-5 text-muted-foreground hover:text-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {/* Nombre */}
        <div className="md:col-span-2">
          <label className="text-sm text-muted-foreground mb-1.5 block">
            Nombre de la rutina *
          </label>
          <input
            value={routineForm.name}
            onChange={(e) =>
              setRoutineForm((f) => ({ ...f, name: e.target.value }))
            }
            placeholder="Ej. Full Body Principiante"
            className="w-full bg-background border border-border focus:border-primary rounded-lg px-3 py-2.5 text-foreground text-sm outline-none transition-colors"
          />
          {fe("name")}
        </div>

        {/* Descripción */}
        <div className="md:col-span-2">
          <label className="text-sm text-muted-foreground mb-1.5 block">
            Descripción *
          </label>
          <textarea
            value={routineForm.description}
            onChange={(e) =>
              setRoutineForm((f) => ({ ...f, description: e.target.value }))
            }
            placeholder="Describe el objetivo y enfoque de esta rutina..."
            rows={3}
            className="w-full bg-background border border-border focus:border-primary rounded-lg px-3 py-2.5 text-foreground text-sm outline-none transition-colors resize-none"
          />
          {fe("description")}
        </div>

        {/* Especialidad */}
        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">
            Especialidad *
          </label>
          <select
            value={routineForm.specialty}
            onChange={(e) =>
              setRoutineForm((f) => ({ ...f, specialty: e.target.value }))
            }
            className="w-full bg-background border border-border focus:border-primary rounded-lg px-3 py-2.5 text-foreground text-sm outline-none transition-colors"
          >
            <option value="">Seleccionar especialidad</option>
            {specialties.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {fe("specialty")}
        </div>

        {/* Dificultad */}
        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">
            Nivel de dificultad
          </label>
          <select
            value={routineForm.difficulty}
            onChange={(e) =>
              setRoutineForm((f) => ({ ...f, difficulty: e.target.value }))
            }
            className="w-full bg-background border border-border focus:border-primary rounded-lg px-3 py-2.5 text-foreground text-sm outline-none transition-colors"
          >
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Duración */}
        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">
            Duración estimada
          </label>
          <select
            value={routineForm.duration}
            onChange={(e) =>
              setRoutineForm((f) => ({ ...f, duration: e.target.value }))
            }
            className="w-full bg-background border border-border focus:border-primary rounded-lg px-3 py-2.5 text-foreground text-sm outline-none transition-colors"
          >
            {durations.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pasos / Ejercicios */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-foreground text-sm font-medium">
            Ejercicios / Pasos del flujo
            <span className="text-muted-foreground text-xs ml-2">
              ({routineForm.steps.length}/4)
            </span>
          </p>
          {routineForm.steps.length < 4 && (
            <button
              type="button"
              onClick={addStep}
              className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 border border-primary/30 hover:border-primary/60 px-2.5 py-1 rounded-lg transition-colors"
            >
              <Plus className="w-3 h-3" /> Añadir paso
            </button>
          )}
        </div>

        <div className="space-y-4">
          {routineForm.steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-background border border-border rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-xs font-medium">
                    {idx + 1}
                  </span>
                  <p className="text-foreground text-sm font-medium">
                    Paso {idx + 1}
                  </p>
                </div>
                {routineForm.steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(idx)}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Nombre del ejercicio */}
                <div className="sm:col-span-2">
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Nombre del ejercicio *
                  </label>
                  <input
                    value={step.name}
                    onChange={(e) => updateStep(idx, "name", e.target.value)}
                    placeholder="Ej. Sentadilla con barra"
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                  {fe(`step_${idx}_name`)}
                </div>

                {/* Series */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Series
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={step.sets}
                    onChange={(e) => updateStep(idx, "sets", e.target.value)}
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                </div>

                {/* Repeticiones */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Repeticiones
                  </label>
                  <input
                    value={step.reps}
                    onChange={(e) => updateStep(idx, "reps", e.target.value)}
                    placeholder="12 o 15-20"
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                </div>

                {/* Descanso */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Descanso
                  </label>
                  <input
                    value={step.rest}
                    onChange={(e) => updateStep(idx, "rest", e.target.value)}
                    placeholder="60 s"
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                </div>

                {/* Equipamiento */}
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Equipamiento *
                  </label>
                  <input
                    value={step.equipment}
                    onChange={(e) =>
                      updateStep(idx, "equipment", e.target.value)
                    }
                    placeholder="Mancuernas, barra, colchoneta…"
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                  {fe(`step_${idx}_equip`)}
                </div>

                {/* Descripción */}
                <div className="sm:col-span-2">
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Descripción del ejercicio *
                  </label>
                  <textarea
                    value={step.description}
                    onChange={(e) =>
                      updateStep(idx, "description", e.target.value)
                    }
                    placeholder="Explica cómo realizar el ejercicio correctamente..."
                    rows={2}
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors resize-none"
                  />
                  {fe(`step_${idx}_desc`)}
                </div>

                {/* Tip */}
                <div className="sm:col-span-2">
                  <label className="text-xs text-muted-foreground mb-1 block">
                    Tip / consejo (opcional)
                  </label>
                  <input
                    value={step.tip}
                    onChange={(e) => updateStep(idx, "tip", e.target.value)}
                    placeholder="Ej. Mantén la espalda recta durante todo el movimiento"
                    className="w-full bg-card border border-border focus:border-primary rounded-lg px-3 py-2 text-foreground text-sm outline-none transition-colors"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Acciones del formulario */}
      <div className="flex gap-3 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-xl border border-border text-muted-foreground hover:text-foreground text-sm transition-colors"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="px-5 py-2 rounded-xl bg-primary hover:bg-primary/90 text-black text-sm font-medium transition-colors flex items-center gap-2"
        >
          <Check className="w-4 h-4" />{" "}
          {isEditing ? "Guardar cambios" : "Crear rutina"}
        </button>
      </div>
    </div>
  );
}