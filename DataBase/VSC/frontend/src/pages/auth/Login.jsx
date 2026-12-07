import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/authContext';

const Login = () => {
  const navigate = useNavigate();
  const {
    iniciarSesion,
    isAuthenticated,
    usuario,
    obtenerRutaInicioPorRol,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [errorLogin, setErrorLogin] = useState(null);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(obtenerRutaInicioPorRol(usuario?.rol), { replace: true });
    }
  }, [isAuthenticated, navigate, obtenerRutaInicioPorRol, usuario?.rol]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorLogin(null);

    if (!email.trim() || !password.trim()) {
      setErrorLogin({
        codigo: 'CAMPOS_INCOMPLETOS',
        mensaje: 'Ingresa tu correo electrónico y contraseña.',
      });
      return;
    }

    setEnviando(true);

    try {
      const respuesta = await iniciarSesion(email, password);
      // Redirige a '/' (Cliente), '/admin' (Admin/TIC) o '/entrenador' (Entrenador)
      navigate(respuesta.redirectTo, { replace: true });
    } catch (err) {
      const dataError = err.response?.data;
      setErrorLogin({
        codigo: dataError?.codigo || 'ERROR_CONEXION',
        mensaje:
          dataError?.mensaje ||
          'No se pudo conectar con el servidor. Verifica que el backend esté corriendo en el puerto 4000.',
      });
    } finally {
      setEnviando(false);
    }
  };

  const obtenerClaseAlerta = (codigo) => {
    if (codigo === 'CUENTA_BLOQUEADA' || codigo === 'CUENTA_INACTIVA') {
      return 'alert-warning border-warning';
    }
    return 'alert-danger border-danger';
  };

  const llenarAdmin = () => {
    setErrorLogin(null);
    setEmail('admin@gymlocator.com');
    setPassword('Admin123*');
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <h3 className="fw-bold mb-1">Iniciar Sesión</h3>
                <p className="text-muted small mb-0">Ingresa a tu cuenta de GymLocator</p>
              </div>

              {errorLogin && (
                <div className={`alert ${obtenerClaseAlerta(errorLogin.codigo)} py-2 small`} role="alert">
                  <strong>[{errorLogin.codigo}]</strong> {errorLogin.mensaje}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="usuario@gymlocator.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-semibold">
                    Contraseña
                  </label>
                  <div className="input-group">
                    <input
                      id="password"
                      type={mostrarPassword ? 'text' : 'password'}
                      className="form-control"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setMostrarPassword((prev) => !prev)}
                    >
                      {mostrarPassword ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-semibold"
                  disabled={enviando}
                >
                  {enviando ? 'Verificando...' : 'Ingresar'}
                </button>
              </form>

              <button
                type="button"
                className="btn btn-outline-warning w-100 mt-3"
                onClick={llenarAdmin}
              >
                Rellenar acceso de Superusuario ADMIN
              </button>

              <div className="text-center mt-3">
                <Link to="/registro" className="text-decoration-none small">
                  ¿No tienes una cuenta? <strong>Regístrate aquí</strong>
                </Link>
              </div>

              <div className="text-center mt-3">
                <Link to="/" className="text-decoration-none small">
                  ← Volver al inicio
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;