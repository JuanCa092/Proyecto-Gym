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
    <div className="flex-1 overflow-auto bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl text-foreground mb-1">
            Bienvenido, {trainerName}
          </h2>
          <p className="text-muted-foreground">
            Entrenador · {trainerSpecialty}
          </p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: "Clases", value: classes.length, sub: "Asignadas" },
            { label: "Clientes", value: totalClients, sub: "En total" },
            { label: "Rutinas", value: routinesCount, sub: "Creadas" },
          ].map(({ label, value, sub }) => (
            <div
              key={label}
              className="bg-card border border-border rounded-xl p-4 text-center"
            >
              <p className="text-3xl text-foreground font-semibold">{value}</p>
              <p className="text-foreground text-sm font-medium mt-1">
                {label}
              </p>
              <p className="text-muted-foreground text-xs">{sub}</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {classes.map((cls) => (
              <button
                key={cls.id}
                onClick={() => onSelectClass(cls.id)}
                className="w-full flex flex-col items-stretch text-left bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:-translate-y-0.5 transition-all group"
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
}