import { useEffect, useRef, useState } from 'react';
import {
    BarChart3,
    ChevronRight,
    CreditCard,
    Dumbbell,
    MapPin,
} from 'lucide-react';

const navigationItems = [
    { label: 'Membresías', href: '#membresias', Icon: CreditCard },
    {
        label: 'Rutinas de entrenamiento',
        href: '#rutinas',
        Icon: BarChart3,
    },
    { label: 'Ver Sedes', href: '#sedes', Icon: MapPin },
];

function SidebarLeft() {
    const [isOpen, setIsOpen] = useState(false);
    const sidebarRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;

        const handlePointerDown = (event) => {
            if (!sidebarRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        };
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setIsOpen(false);
        };

        document.addEventListener('pointerdown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen]);

    return (
        <div className="sidebar-left" ref={sidebarRef}>
            <button
                type="button"
                className="sidebar-left__toggle"
                onClick={() => setIsOpen((open) => !open)}
                aria-label={isOpen ? 'Cerrar navegación' : 'Abrir navegación'}
                aria-expanded={isOpen}
                aria-controls="sidebar-left-navigation">
                <Dumbbell size={19} aria-hidden="true" />
            </button>

            {isOpen && (
                <nav
                    id="sidebar-left-navigation"
                    className="sidebar-left__menu"
                    aria-label="Explorar">
                    <h2 className="sidebar-left__heading">Explorar</h2>
                    <ul className="sidebar-left__items">
                        {navigationItems.map(({ label, href, Icon }) => (
                            <li key={label}>
                                <a
                                    className="sidebar-left__link"
                                    href={href}
                                    onClick={() => setIsOpen(false)}>
                                    <span className="sidebar-left__icon">
                                        <Icon size={17} aria-hidden="true" />
                                    </span>
                                    <span className="sidebar-left__label">{label}</span>
                                    <ChevronRight
                                        className="sidebar-left__chevron"
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="sidebar-left__footer">GymLocator · Bogotá</p>
                </nav>
            )}
        </div>
    );
}

export default SidebarLeft;
