import {
  SEDES_INICIALES,
  CLASES_INICIALES,
  HORARIOS_INICIALES,
  RUTINAS_INICIALES,
  USUARIOS_INICIALES,
} from './adminData';

export const MOCK_DB_KEY = 'gymlocator_mock_db_v2';

const clonar = (valor) => JSON.parse(JSON.stringify(valor));

export const crearDatosInicialesMock = () => ({
  sedes: clonar(SEDES_INICIALES),
  clases: clonar(CLASES_INICIALES),
  horarios: clonar(HORARIOS_INICIALES),
  rutinas: clonar(RUTINAS_INICIALES),
  reservasMock: [],
  reservasClases: [
    {
      id_reserva: 1,
      id_usuario: 1,
      id_horario: 1,
      id_clase: 201,
      id_sede: 101,
      fecha_reserva: '2026-12-04',
      estado: 'reservada',
    },
    {
      id_reserva: 2,
      id_usuario: 1,
      id_horario: 3,
      id_clase: 202,
      id_sede: 102,
      fecha_reserva: '2026-12-05',
      estado: 'reservada',
    },
  ],
  sedesFavoritas: [
    { id_usuario: 1, id_sede: 101 },
    { id_usuario: 1, id_sede: 102 },
  ],
  rutinasUsuario: clonar(RUTINAS_INICIALES).map((rutina) => ({
    ...rutina,
    asignada_por: rutina.id_usuario ? 'Entrenador' : 'GymLocator',
  })),
  planes: [
    { id_plan: 1, nombre: 'Estándar', precio: 30000, clases: 15, descripcion: '15 clases al mes' },
    { id_plan: 2, nombre: 'Premium', precio: 50000, clases: 30, descripcion: '30 clases al mes' },
    { id_plan: 3, nombre: 'Entusiasta', precio: 100000, clases: null, descripcion: 'Clases ilimitadas' },
  ],
  membresiasUsuario: [],
  usuarios: clonar(USUARIOS_INICIALES),
});

export const cargarMockDatabase = () => {
  try {
    const guardado = localStorage.getItem(MOCK_DB_KEY);
    if (guardado) {
      const datos = JSON.parse(guardado);
      return {
        ...crearDatosInicialesMock(),
        ...datos,
        usuarios: Array.isArray(datos.usuarios) && datos.usuarios.length > 0
          ? datos.usuarios
          : clonar(USUARIOS_INICIALES),
      };
    }
  } catch {
    localStorage.removeItem(MOCK_DB_KEY);
  }
  return crearDatosInicialesMock();
};

export const guardarMockDatabase = (datos) => {
  localStorage.setItem(MOCK_DB_KEY, JSON.stringify(datos));
};

export const crearUsuarioMock = (datos, datosFormulario) => {
  const email = datosFormulario.email?.trim().toLowerCase() || '';
  const numDoc = String(datosFormulario.num_doc ?? '').trim();
  const tipoDoc = datosFormulario.tipo_doc || 'CC';

  const duplicadoEmail = datos.usuarios.some((usuario) => usuario.email?.toLowerCase() === email);
  const duplicadoDocumento = datos.usuarios.some(
    (usuario) => usuario.tipo_doc === tipoDoc && String(usuario.num_doc ?? '').trim() === numDoc
  );
  if (!email) return { ok: false, mensaje: 'El correo electrónico es obligatorio.' };
  if (duplicadoEmail) return { ok: false, mensaje: 'Ya existe un usuario con este correo electrónico.' };
  if (duplicadoDocumento) return { ok: false, mensaje: 'Ya existe un usuario con este documento.' };

  const nuevo = {
    id_usuario: Math.max(0, ...datos.usuarios.map((usuario) => Number(usuario.id_usuario) || 0)) + 1,
    nombre: datosFormulario.nombre?.trim() || '',
    apellido: datosFormulario.apellido?.trim() || '',
    tipo_doc: tipoDoc,
    num_doc: numDoc,
    email,
    telefono: datosFormulario.telefono?.trim() || '',
    password: datosFormulario.password || 'Usuario123*',
    rol: datosFormulario.rol || 'CLIENTE',
    estado: datosFormulario.estado ?? 1,
    intentos_fallidos: 0,
    bloqueado: 0,
    especializacion: datosFormulario.especializacion || '',
    especializaciones: datosFormulario.especializaciones || [],
    creado_por: datosFormulario.creado_por || '',
    created_at: new Date().toISOString(),
  };
  datos.usuarios = [...datos.usuarios, nuevo];
  guardarMockDatabase(datos);
  return { ok: true, usuario: nuevo };
};

export const actualizarUsuarioMock = (datos, idUsuario, cambios) => {
  const id = Number(idUsuario);
  const usuario = datos.usuarios.find((item) => Number(item.id_usuario) === id);
  if (!usuario) return { ok: false, mensaje: 'Usuario no encontrado.' };
  if (usuario.esSuperAdmin || usuario.id_usuario === 1 || usuario.rol === 'ADMIN') {
    cambios = { ...cambios };
    delete cambios.rol;
  }
  datos.usuarios = datos.usuarios.map((item) =>
    Number(item.id_usuario) === id
      ? { ...item, ...cambios, rol: item.rol }
      : item
  );
  guardarMockDatabase(datos);
  return { ok: true };
};

export const eliminarUsuarioMock = (datos, idUsuario) => {
  const id = Number(idUsuario);
  const usuario = datos.usuarios.find((item) => Number(item.id_usuario) === id);
  if (!usuario) return { ok: false, mensaje: 'Usuario no encontrado.' };
  if (usuario.esSuperAdmin || usuario.id_usuario === 1 || usuario.rol === 'ADMIN') {
    return { ok: false, mensaje: 'No se puede eliminar al Superadministrador ni a usuarios ADMIN.' };
  }
  datos.usuarios = datos.usuarios.filter((item) => Number(item.id_usuario) !== id);
  guardarMockDatabase(datos);
  return { ok: true };
};

export const resetMockDatabase = () => {
  const datos = crearDatosInicialesMock();
  guardarMockDatabase(datos);
  return datos;
};
