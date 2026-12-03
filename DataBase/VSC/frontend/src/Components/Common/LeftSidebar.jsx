import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LeftSidebar() {
  const navigate = useNavigate()
  const [abierto, setAbierto] = useState(false)
  const panelRef = useRef(null)
  const btnRef = useRef(null)

  // Cerrar al hacer clic fuera del panel y del botón
  useEffect(() => {
    function handleClick(e) {
      if (
        panelRef.current && !panelRef.current.contains(e.target) &&
        btnRef.current && !btnRef.current.contains(e.target)
      ) {
        setAbierto(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const irARutinas = () => {
    setAbierto(false)
    navigate('/rutinas')
  }

  const irASedes = () => {
    setAbierto(false)
    const el = document.getElementById('locations')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Botón de apertura */}
      <button
        ref={btnRef}
        type="button"
        onClick={() => setAbierto((o) => !o)}
        className={`gl-side-toggle ${abierto ? 'is-open' : ''}`}
        aria-label="Menú de exploración"
        aria-expanded={abierto}
      >
        <i className="bi bi-lightning-charge-fill fs-5"></i>
      </button>

      {/* Panel */}
      <div ref={panelRef} className={`gl-side-panel ${abierto ? 'is-open' : ''}`}>
        <div className="px-3 py-2 border-bottom border-secondary-subtle">
          <p className="gl-side-title mb-0">Explorar</p>
        </div>

        <div className="p-2 d-flex flex-column gap-1">
          <button type="button" className="gl-side-item gl-side-item-primary" onClick={irARutinas}>
            <span className="gl-side-icon gl-side-icon-primary">
              <i className="bi bi-bar-chart-fill"></i>
            </span>
            <span className="flex-grow-1 small text-start">Rutinas de entrenamiento</span>
            <i className="bi bi-chevron-right gl-side-chevron"></i>
          </button>

          <button type="button" className="gl-side-item" onClick={irASedes}>
            <span className="gl-side-icon gl-side-icon-blue">
              <i className="bi bi-geo-alt-fill"></i>
            </span>
            <span className="flex-grow-1 small text-start">Ver Sedes</span>
            <i className="bi bi-chevron-right gl-side-chevron"></i>
          </button>
        </div>

        <div className="px-3 py-2 border-top border-secondary-subtle">
          <p className="text-center text-secondary mb-0" style={{ fontSize: '0.65rem' }}>
            GymLocator · Bogotá
          </p>
        </div>
      </div>
    </>
  )
}