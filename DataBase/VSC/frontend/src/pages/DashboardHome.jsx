import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowDown,
    Dumbbell,
    LayoutDashboard,
    LogIn,
    Moon,
    Search,
    Sun,
    UserPlus,
    UserRound,
} from 'lucide-react';
import SidebarLeft from '../Components/Common/SidebarLeft';
import './DashboardHome.css';

function DashboardHome() {
    const [isLightTheme, setIsLightTheme] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);

    useEffect(() => {
        if (!isAccountOpen) return undefined;

        const handleEscape = (event) => {
            if (event.key === 'Escape') setIsAccountOpen(false);
        };

        document.addEventListener('keydown', handleEscape);
        document.body.classList.add('gym-account-open');

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.classList.remove('gym-account-open');
        };
    }, [isAccountOpen]);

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

                <button
                    type="button"
                    className="gym-home__account"
                    onClick={() => setIsAccountOpen(true)}
                    aria-expanded={isAccountOpen}
                    aria-controls="gym-account-sidebar">
                    <UserRound size={16} aria-hidden="true" />
                    <span>Mi Cuenta</span>
                </button>
            </div>
        </header>

        <div
            className={`gym-account${isAccountOpen ? ' gym-account--open' : ''}`}
            aria-hidden={!isAccountOpen}>
            <button
                type="button"
                className="gym-account__backdrop"
                onClick={() => setIsAccountOpen(false)}
                aria-label="Cerrar Mi Cuenta"
                tabIndex={isAccountOpen ? 0 : -1}
            />
            <aside
                id="gym-account-sidebar"
                className="gym-account__sidebar"
                role="dialog"
                aria-modal="true"
                aria-labelledby="gym-account-title">
                <div className="gym-account__header">
                    <div className="gym-account__brand">
                        <span className="gym-account__brand-icon" aria-hidden="true">
                            <Dumbbell size={20} />
                        </span>
                        <span>GymLocator</span>
                    </div>
                    <h2 id="gym-account-title">Mi Cuenta</h2>
                    <p>Accede a tu cuenta o crea una nueva</p>
                </div>

                <nav className="gym-account__menu" aria-label="Opciones de cuenta">
                    <Link
                        to="/login"
                        className="gym-account__link gym-account__link--outline"
                        onClick={() => setIsAccountOpen(false)}>
                        <span className="gym-account__link-icon" aria-hidden="true">
                            <LogIn size={18} />
                        </span>
                        Iniciar Sesión
                    </Link>
                    <Link
                        to="/registro"
                        className="gym-account__link gym-account__link--primary"
                        onClick={() => setIsAccountOpen(false)}>
                        <span className="gym-account__link-icon" aria-hidden="true">
                            <UserPlus size={18} />
                        </span>
                        Registrarse
                    </Link>

                    <div className="gym-account__divider" />

                    <Link
                        to="/admin"
                        className="gym-account__link gym-account__link--muted"
                        onClick={() => setIsAccountOpen(false)}>
                        <span className="gym-account__link-icon" aria-hidden="true">
                            <LayoutDashboard size={18} />
                        </span>
                        Panel Admin
                    </Link>
                    <Link
                        to="/entrenador"
                        className="gym-account__link gym-account__link--muted"
                        onClick={() => setIsAccountOpen(false)}>
                        <span className="gym-account__link-icon" aria-hidden="true">
                            <Dumbbell size={18} />
                        </span>
                        Panel Entrenador
                    </Link>
                </nav>
            </aside>
        </div>

        <main>
            <section className="gym-home__hero" aria-labelledby="gym-home-title">
                <SidebarLeft />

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