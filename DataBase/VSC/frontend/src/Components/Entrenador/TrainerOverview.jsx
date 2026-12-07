import { BarChart2, Users, Clock, MapPin, ChevronRight } from "lucide-react";

export function TrainerOverview({
  trainerName = "Entrenador",
  trainerSpecialty = "Sin especialidad",
  classes = [],
  routinesCount = 0,
  onSelectClass,
}) {
  const totalClients = classes.reduce(
    (acc, c) => acc + (c.clients?.length || 0),
    0
  );

  return (
    <main className="gym-dashboard-main flex-grow-1 overflow-auto">
      <div className="container py-4">
        <div className="mb-8">
          <h2 className="fs-2 mb-1">
            Hola, {trainerName}
          </h2>
          <p className="text-muted-foreground">
            Entrenador · {trainerSpecialty}
          </p>
        </div>

        {/* Estadísticas */}
        <div className="row g-3 mb-4">
          {[
            { label: "Clases", value: classes.length, sub: "Asignadas" },
            { label: "Clientes", value: totalClients, sub: "En total" },
            { label: "Rutinas", value: routinesCount, sub: "Creadas" },
          ].map(({ label, value, sub }) => (
            <div className="col-12 col-md-4" key={label}>
              <div className="gym-summary-card gym-dashboard-card card p-4 text-center h-100">
                <p className="fs-2 fw-semibold mb-1">{value}</p>
                <p className="fw-medium mb-1">{label}</p>
                <p className="text-secondary small mb-0">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tarjetas rápidas de clases */}
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">
          Tus clases
        </p>

        {classes.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-8 text-center">
            <p className="text-muted-foreground text-sm">
              No tienes clases asignadas por el momento.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {classes.map((cls) => (
              <div className="col-12 col-md-6" key={cls.id}>
                <button
                  onClick={() => onSelectClass(cls.id)}
                  className="gym-dashboard-card card w-100 h-100 d-flex flex-column text-start p-4"
                >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="text-lg text-foreground font-semibold">{cls.name}</h3>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-400" />
                    {cls.sede}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3 text-primary" />
                    {cls.schedule}
                  </span>
                </div>
                <div className="flex items-center gap-2 border-t border-border pt-3">
                  <Users className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {cls.clients?.length || 0} clientes
                  </span>
                  {cls.assignedRoutineId ? (
                    <span className="ml-auto text-xs text-primary flex items-center gap-1">
                      <BarChart2 className="w-3 h-3" />
                      Rutina asignada
                    </span>
                  ) : (
                    <span className="ml-auto text-xs text-muted-foreground/50">
                      Sin rutina
                    </span>
                  )}
                </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}