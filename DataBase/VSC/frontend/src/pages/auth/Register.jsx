import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useGymData } from '../../context/GymDataContext';

const estadoInicial = {
  nombre: '',
  apellido: '',
  tipo_doc: 'CC',
  num_doc: '',
  email: '',
  telefono: '',
  password: '',
  confirmPassword: '',
};

export default function Register() {
  const navigate = useNavigate();
  const { registrarUsuarioMock } = useGymData();
  const [formulario, setFormulario] = useState(estadoInicial);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [enviando, setEnviando] = useState(false);

  const cambiar = (campo) => (event) => {
    setFormulario((actual) => ({ ...actual, [campo]: event.target.value }));
  };

  const validar = () => {
    const requeridos = ['nombre', 'apellido', 'num_doc', 'email', 'telefono', 'password', 'confirmPassword'];
    if (requeridos.some((campo) => !String(formulario[campo]).trim())) {
      return 'Todos los campos son obligatorios.';
    }
    if (formulario.password.length < 6) {
      return 'La contraseña debe tener mínimo 6 caracteres.';
    }
    if (formulario.password !== formulario.confirmPassword) {
      return 'Las contraseñas no coinciden.';
    }
    return '';
  };

  const enviar = (event) => {
    event.preventDefault();
    setError('');
    setExito('');

    const errorValidacion = validar();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    setEnviando(true);
    const resultado = registrarUsuarioMock(formulario);
    if (!resultado.ok) {
      setError(resultado.mensaje);
      setEnviando(false);
      return;
    }

    setExito('Usuario mock creado correctamente.');
    setTimeout(() => navigate('/login', { replace: true }), 1500);
  };

  return (
    <main className="gym-page d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <section className="gym-location-card card shadow-lg">
              <div className="card-body p-4 p-md-5">
                <h1 className="h3 text-center mb-1">Crear cuenta</h1>
                <p className="text-secondary text-center mb-4">Regístrate en GymLocator</p>

                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                {exito && (
                  <div className="alert alert-success" role="status">
                    {exito}{' '}
                    <button type="button" className="btn btn-link p-0 ms-1" onClick={() => navigate('/login')}>
                      Ir a iniciar sesión
                    </button>
                  </div>
                )}

                <form onSubmit={enviar} noValidate>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="nombre">Nombre</label>
                      <input id="nombre" className="form-control" value={formulario.nombre} onChange={cambiar('nombre')} required />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="apellido">Apellido</label>
                      <input id="apellido" className="form-control" value={formulario.apellido} onChange={cambiar('apellido')} required />
                    </div>
                    <div className="col-12 col-md-4">
                      <label className="form-label" htmlFor="tipo_doc">Tipo de documento</label>
                      <select id="tipo_doc" className="form-select" value={formulario.tipo_doc} onChange={cambiar('tipo_doc')}>
                        {['CC', 'CE', 'TI', 'PAS', 'NIT'].map((tipo) => (
                          <option key={tipo} value={tipo}>{tipo}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12 col-md-8">
                      <label className="form-label" htmlFor="num_doc">Número de documento</label>
                      <input id="num_doc" className="form-control" value={formulario.num_doc} onChange={cambiar('num_doc')} required />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="email">Correo electrónico</label>
                      <input id="email" type="email" className="form-control" value={formulario.email} onChange={cambiar('email')} required />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="telefono">Teléfono</label>
                      <input id="telefono" type="tel" className="form-control" value={formulario.telefono} onChange={cambiar('telefono')} required />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="password">Contraseña</label>
                      <input id="password" type="password" className="form-control" value={formulario.password} onChange={cambiar('password')} required />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="confirmPassword">Confirmar contraseña</label>
                      <input id="confirmPassword" type="password" className="form-control" value={formulario.confirmPassword} onChange={cambiar('confirmPassword')} required />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-brand w-100 mt-4" disabled={enviando}>
                    {enviando ? 'Guardando...' : 'Crear cuenta'}
                  </button>
                </form>

                <div className="text-center mt-3">
                  <Link to="/login" className="text-decoration-none small">
                    ¿Ya tienes cuenta? <strong>Inicia sesión</strong>
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
