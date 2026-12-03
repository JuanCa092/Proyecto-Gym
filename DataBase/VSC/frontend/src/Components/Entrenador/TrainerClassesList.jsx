import {
  CalendarCheck,
  BarChart2,
  Users,
  Clock,
  MapPin,
  ChevronRight,
} from "lucide-react";

export function TrainerClassesList({ classes = [], onSelectClass }) {
  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl text-foreground mb-1">Mis Clases</h2>
          <p className="text-muted-foreground">
            {classes.length} clases asignadas
          </p>
        </div>

        {classes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <CalendarCheck className="w-8 h-8 text-primary" />
            </div>
            <p className="text-foreground mb-1">Sin clases asignadas</p>
            <p className="text-muted-foreground text-sm">
              Cuando se te asignen clases aparecerán aquí.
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
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2.5 py-0.5 rounded-full">
                    {cls.specialty}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
                <h3 className="text-lg text-foreground font-semibold mb-3">
                  {cls.name}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 mb-4">
                  {cls.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3 text-primary" />
                    {cls.schedule}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-400" />
                    {cls.sede}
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
                    <span className="ml-auto text-xs text-orange-400/70">
                      Sin rutina asignada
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