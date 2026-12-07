import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGymData } from '../../context/GymDataContext';
import { useAuth } from '../../context/authContext';

export default function MembresiasPage() {
  const gym = useGymData();
  const { usuario, isAuthenticated } = useAuth();
  const [mensaje, setMensaje] = useState('');
  const planes = gym.planes || [
    { id_plan: 1, nombre: 'Estándar', precio: 30000, clases: 15, descripcion: '15 clases al mes' },
    { id_plan: 2, nombre: 'Premium', precio: 50000, clases: 30, descripcion: '30 clases al mes' },
    { id_plan: 3, nombre: 'Entusiasta', precio: 100000, clases: null, descripcion: 'Clases ilimitadas' },
  ];

  const elegirPlan = (plan) => {
    if (!isAuthenticated) {
      setMensaje('Inicia sesión para activar una membresía.');
      return;
    }
    gym.seleccionarMembresia?.(usuario.id_usuario, plan);
    setMensaje(`Membresía ${plan.nombre} activada correctamente.`);
  };

  return (
    <main className="gym-page public-memberships-page">
      <div className="container py-4">
        <Link to="/" className="public-back-link">← Volver al inicio</Link>
        <div className="mt-4">
          <span className="public-routines-badge">Membresías GymLocator</span>
          <h1 className="mt-3">Un plan para cada meta.</h1>
          <p className="text-secondary">Elige la membresía que mejor se adapte a tu rutina de entrenamiento.</p>
        </div>

        {mensaje && <div className="alert alert-dark border-warning">{mensaje}</div>}

        <div className="row g-4 mt-2">
          {planes.map((plan) => (
            <div className="col-12 col-md-4" key={plan.id_plan}>
              <article className="public-plan-card">
                <header>{plan.nombre}</header>
                <div className="public-plan-body">
                  <h2>${Number(plan.precio).toLocaleString('es-CO')} <small>/mes</small></h2>
                  <p className="text-secondary">Pesos colombianos · Facturación mensual</p>
                  <ul>
                    <li><i className="bi bi-check-circle-fill"></i>{plan.descripcion}</li>
                    <li><i className="bi bi-check-circle-fill"></i>Acceso a clases disponibles</li>
                    <li><i className="bi bi-check-circle-fill"></i>Registro en tu perfil</li>
                  </ul>
                  <button type="button" onClick={() => elegirPlan(plan)}>Elegir {plan.nombre} →</button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
