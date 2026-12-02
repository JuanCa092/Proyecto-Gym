import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowDown,
    Dumbbell,
    Moon,
    Search,
    Sun,
    UserRound,
} from 'lucide-react';
import './DashboardHome.css';

function DashboardHome() {
    const [isLightTheme, setIsLightTheme] = useState(false);

    return (
    <div className={`gym-home${isLightTheme ? ' gym-home--light' : ''}`}>
        <header className="gym-home__header">
            <div className="gym-home__header-content">
                <div className="gym-home__brand-group">
                    <button
                    type="button"
                    className="gym-home__theme-toggle"
                    onClick={() => setIsLightTheme((current) => !current)}
                    aria-label={
                    isLightTheme ? 'Activar tema oscuro' : 'Activar tema claro'
                    }>
                        {isLightTheme ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                    <Link to="/" className="gym-home__brand">
                        GymLocator
                    </Link>
                </div>

                <Link to="/login" className="gym-home__account">
                    <UserRound size={16} aria-hidden="true" />
                    <span>Mi Cuenta</span>
                </Link>
            </div>
        </header>

        <main>
            <section className="gym-home__hero" aria-labelledby="gym-home-title">
                <a href="#sedes"
                className="gym-home__quick-link"
                aria-label="Descubre GymLocator">
                    <Dumbbell size={19} aria-hidden="true" />
                </a>

                <div className="gym-home__hero-content">
                    <h1 id="gym-home-title" className="gym-home__title">
                        Encuentra Tu Gimnasio Ideal
                    </h1>
                    <p className="gym-home__description">
                        Bienvenido a GymLocator, tu plataforma para descubrir todas
                        nuestras sedes de gimnasios. Encuentra la ubicación más cercana a
                        ti y comienza tu viaje hacia una vida más saludable.
                    </p>
                    <a href="#sedes" className="gym-home__primary-action">
                        Ver Sedes Disponibles
                    </a>
                </div>

                <a href="#sedes"
                className="gym-home__scroll-link"
                aria-label="Desplazarse para descubrir más">
                    <ArrowDown size={22} aria-hidden="true" />
                </a>
            </section>

            <section
            id="sedes"
            className="gym-home__discover"
            aria-labelledby="gym-home-discover-title">
                <div className="gym-home__discover-heading">
                    <h2 id="gym-home-discover-title">
                        Nuestras Sedes en Bogotá
                    </h2>
                    <p>
                        Estamos preparando el catálogo de gimnasios en Bogotá. Pronto
                        podrás explorar las sedes disponibles y filtrarlas por nombre,
                        localidad y especialidad.
                    </p>
                </div>

                <div className="gym-home__filters" aria-labelledby="gym-home-filters-title">
                    <h3 id="gym-home-filters-title" className="gym-home__filters-title">
                        <Search size={18} aria-hidden="true" />
                        Filtrar Gimnasios
                    </h3>

                    <div className="gym-home__filters-grid">
                        <div className="gym-home__filter">
                            <label htmlFor="gym-name">Nombre del gimnasio</label>
                            <input
                            id="gym-name"
                            type="search"
                            placeholder="Buscar por nombre..."
                            disabled
                            />
                        </div>

                        <div className="gym-home__filter">
                            <label htmlFor="gym-locality">Localidad</label>
                            <select id="gym-locality" defaultValue="" disabled>
                                <option value="">Todas las localidades</option>
                            </select>
                        </div>

                        <div className="gym-home__filter">
                            <label htmlFor="gym-specialty">Especialidad</label>
                            <select id="gym-specialty" defaultValue="" disabled>
                                <option value="">Todas las especialidades</option>
                            </select>
                        </div>
                    </div>
                </div>

                <p className="gym-home__results-count" role="status">
                    Aún no hay sedes añadidas.
                </p>

                <div className="gym-home__empty-state">
                    <Dumbbell size={27} aria-hidden="true" />
                    <h3>Próximamente</h3>
                    <p>
                        Proximamente...
                    </p>
                </div>
            </section>
        </main>
    </div>
    );
}

export default DashboardHome;