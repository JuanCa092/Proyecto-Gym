import { useGymData } from '../../../context/GymDataContext';

const planes = [
  { nombre: 'Mensual', precio: '$89.900', descripcion: 'Acceso completo a una sede.' },
  { nombre: 'Premium', precio: '$129.900', descripcion: 'Acceso a todas las sedes y clases.', destacado: true },
  { nombre: 'Anual', precio: '$899.900', descripcion: 'Ahorra con acceso completo por un año.' },
];

export default function PlanesSection() {
  const { rutinas } = useGymData();
  return (
    <>
    <section className="gym-plans gym-section container py-5">
      <div className="text-center mb-4">
        <h2 className="gym-section-title fw-bold">Planes disponibles</h2>
      </div>
      <div className="row g-4">
        {planes.map((plan) => (
          <div className="col-12 col-md-4" key={plan.nombre}>
            <article className={`gym-plan-card card h-100 p-4 text-center ${plan.destacado ? 'gym-plan-featured' : ''}`}>
              <h3 className="h4">{plan.nombre}</h3>
              <p className="display-6 fw-bold mb-2">{plan.precio}</p>
              <p className={plan.destacado ? 'mb-0' : 'text-secondary mb-0'}>{plan.descripcion}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
    <section className="gym-section container pb-5">
      <h2 className="gym-section-title fw-bold mb-4">Rutinas disponibles</h2>
      <div className="row g-4">
        {rutinas.filter((rutina) => rutina.estado === 'activo').map((rutina) => (
          <div className="col-12 col-md-6 col-lg-4" key={rutina.id_rutina}>
            <article className="gym-plan-card card h-100 p-4">
              <span className="badge gym-location-badge align-self-start mb-2">{rutina.nivel}</span>
              <h3 className="h5">{rutina.nombre}</h3>
              <p className="text-secondary small">{rutina.descripcion}</p>
              <p className="small mb-0">{rutina.duracion_min} min · {rutina.num_ejercicios} ejercicios</p>
            </article>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
