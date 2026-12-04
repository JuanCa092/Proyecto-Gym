import { useMemo, useState } from 'react';
import { useGymData } from '../../context/GymDataContext';
import SafeImage from '../../components/common/SafeImage';

export default function RutinasPage() {
  const { rutinas = [], rutinasUsuario = [] } = useGymData();
  const combinadas = useMemo(() => {
    const mapa = new Map();
    [...(rutinasUsuario || []), ...(rutinas || [])].forEach((rutina) => mapa.set(rutina.id_rutina, rutina));
    return [...mapa.values()];
  }, [rutinas, rutinasUsuario]);
  const [categoria, setCategoria] = useState('Todas');
  const categorias = useMemo(
    () => ['Todas', ...new Set(combinadas.map((rutina) => rutina.categoria || rutina.category).filter(Boolean))],
    [combinadas]
  );
  const filtradas = categoria === 'Todas'
    ? combinadas
    : combinadas.filter((rutina) => (rutina.categoria || rutina.category) === categoria);

  return (
    <main className="gym-page public-routines-page">
      <section className="public-routines-hero">
        <SafeImage
          src="/images/rutinas-hero.jpg"
          alt="Entrenamiento GymLocator"
          className="public-routines-hero-image"
        />
        <div className="public-routines-hero-overlay"></div>
        <div className="container">
          <span className="public-routines-badge">ENTRENAMIENTOS</span>
          <h1>Rutinas de entrenamiento</h1>
          <p>Encuentra rutinas diseñadas para alcanzar tu objetivo físico y mejorar tu rendimiento.</p>
          <span className="public-routine-count">{rutinas.length} rutinas disponibles</span>
        </div>
      </section>

      <div className="container py-4">
        <div className="public-routine-pills mb-3">
          {categorias.map((item) => (
            <button
              type="button"
              key={item}
              className={categoria === item ? 'active' : ''}
              onClick={() => setCategoria(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="text-secondary mb-3">{filtradas.length} rutinas en total</p>

        <div className="row g-4">
          {filtradas.map((rutina) => (
            <div className="col-12 col-md-6 col-lg-4" key={rutina.id_rutina}>
              <article className="public-routine-card">
                <span className="public-routine-category">{rutina.categoria || rutina.category || 'Funcional'}</span>
                <h2>{rutina.nombre || rutina.name}</h2>
                <p className="public-routine-description">{rutina.descripcion || rutina.description}</p>
                <span className="public-routine-level">{rutina.nivel || rutina.difficulty || 'Intermedio'}</span>
                <div className="public-routine-meta">
                  <span>⏱ {rutina.duracion_min || rutina.duration || 45} min</span>
                  <span>🏋️ {rutina.num_ejercicios || rutina.ejercicios?.length || rutina.steps?.length || 0} ejercicios</span>
                </div>
                <details className="public-routine-details">
                  <summary>Ver ejercicios <i className="bi bi-chevron-down"></i></summary>
                  {(rutina.ejercicios || rutina.steps || []).map((ejercicio, index) => (
                    <p key={`${ejercicio.nombre || ejercicio.name}-${index}`}>
                      {ejercicio.nombre || ejercicio.name}
                      {(ejercicio.repeticiones || ejercicio.reps) ? ` · ${ejercicio.repeticiones || ejercicio.reps}` : ''}
                    </p>
                  ))}
                </details>
              </article>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
