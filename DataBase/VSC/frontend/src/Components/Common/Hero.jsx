export default function Hero() {
  const irASedes = () => {
    const el = document.getElementById('locations')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="gl-hero d-flex align-items-center justify-content-center">
      <div className="gl-hero-bg"></div>

      <div className="container position-relative text-center px-4" style={{ zIndex: 1, maxWidth: '56rem' }}>
        <h1 className="display-5 mb-4 gl-brand">Encuentra Tu Gimnasio Ideal</h1>
        <p className="fs-5 gl-hero-text mb-4 mx-auto" style={{ maxWidth: '42rem' }}>
          Bienvenido a GymLocator, tu plataforma para descubrir todas nuestras sedes de gimnasios.
          Encuentra la ubicación más cercana a ti y comienza tu viaje hacia una vida más saludable.
        </p>
        <button type="button" className="btn btn-brand btn-lg px-5 py-3" onClick={irASedes}>
          Ver Sedes Disponibles
        </button>
      </div>

      <div className="gl-hero-arrow">
        <i className="bi bi-arrow-down fs-4"></i>
      </div>
    </section>
  )
}