import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';

export default function HeroSection() {
  const { usuario, isAuthenticated } = useAuth();
  const irASedes = () => {
    document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="gl-hero d-flex align-items-center justify-content-center">
      <div className="container position-relative text-center px-4">
        <h1 className="display-5 mb-4 gl-brand">Encuentra Tu Gimnasio Ideal</h1>
        <p className="fs-5 gl-hero-text mb-4 mx-auto">
          Bienvenido a GymLocator, tu plataforma para descubrir todas nuestras sedes de gimnasios.
          Encuentra la ubicación más cercana y comienza tu viaje hacia una vida más saludable.
        </p>
        <button type="button" className="btn btn-brand btn-lg px-5 py-3" onClick={irASedes}>
          Ver Sedes Disponibles
        </button>
        {isAuthenticated && (usuario?.rol === 'ADMIN' || usuario?.rol === 'ENCARGADO_TI') && (
          <div className="mt-3 d-flex justify-content-center gap-2">
            <Link to="/admin" className="btn btn-brand">Panel TIC / Admin</Link>
            {usuario?.rol === 'ADMIN' && (
              <Link to="/entrenador" className="btn btn-outline-warning">Panel Entrenador</Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
