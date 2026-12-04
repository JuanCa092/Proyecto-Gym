import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  SEDES_INICIALES,
  CLASES_INICIALES,
  USUARIOS_INICIALES,
  HORARIOS_INICIALES,
  RUTINAS_INICIALES,
} from '../mocks/adminData';
import {
  cargarMockDatabase,
  guardarMockDatabase,
  crearUsuarioMock,
  actualizarUsuarioMock,
  eliminarUsuarioMock,
  resetMockDatabase,
} from '../mocks/mockDatabase';

const GymDataContext = createContext(null);
const datosIniciales = () => ({
  sedes: SEDES_INICIALES,
  clases: CLASES_INICIALES,
  usuarios: USUARIOS_INICIALES,
  horarios: HORARIOS_INICIALES,
  rutinas: RUTINAS_INICIALES,
});

export function GymDataProvider({ children }) {
  const [datos, setDatos] = useState(() => cargarMockDatabase());

  useEffect(() => {
    guardarMockDatabase(datos);
  }, [datos]);

  const setColeccion = (nombre, valor) =>
    setDatos((actual) => ({
      ...actual,
      [nombre]: typeof valor === 'function' ? valor(actual[nombre]) : valor,
    }));

  const crearSede = (sede) => {
    const nueva = {
      estado: 'activo',
      id_clases_asignadas: [],
      imagen_url: '/images/sede-default.jpg',
      ...sede,
      id_sede: sede.id_sede || Math.max(100, ...datos.sedes.map((item) => item.id_sede)) + 1,
    };
    setColeccion('sedes', (actual) => [...actual, nueva]);
    return nueva;
  };

  const actualizarSede = (idSede, cambios) => {
    setColeccion('sedes', (actual) =>
      actual.map((sede) => sede.id_sede === idSede ? { ...sede, ...cambios } : sede)
    );
  };

  const eliminarSede = (idSede) => {
    setColeccion('sedes', (actual) => actual.filter((sede) => sede.id_sede !== idSede));
    setColeccion('horarios', (actual) => actual.filter((horario) => horario.id_sede !== idSede));
  };

  const asignarClase = (idSede, idClase) => {
    setColeccion('sedes', (actual) =>
      actual.map((sede) => sede.id_sede === idSede
        ? { ...sede, id_clases_asignadas: [...new Set([...(sede.id_clases_asignadas || []), idClase])] }
        : sede)
    );
  };

  const quitarClase = (idSede, idClase) => {
    setColeccion('sedes', (actual) =>
      actual.map((sede) => sede.id_sede === idSede
        ? { ...sede, id_clases_asignadas: (sede.id_clases_asignadas || []).filter((id) => id !== idClase) }
        : sede)
    );
  };

  const crearClase = (clase) => {
    const nueva = {
      duracion: '60 min',
      nivel: 'Todos los niveles',
      estado: 'activo',
      ...clase,
      id_clase: clase.id_clase || Math.max(200, ...datos.clases.map((item) => item.id_clase)) + 1,
    };
    setColeccion('clases', (actual) => [...actual, nueva]);
    return nueva;
  };

  const actualizarClase = (idClase, cambios) =>
    setColeccion('clases', (actual) =>
      actual.map((clase) => clase.id_clase === idClase ? { ...clase, ...cambios } : clase)
    );

  const crearRutina = (rutina) => {
    const nueva = {
      estado: 'activo',
      ...rutina,
      id_rutina: rutina.id_rutina || Math.max(0, ...datos.rutinas.map((item) => item.id_rutina)) + 1,
      num_ejercicios: rutina.ejercicios?.length ?? rutina.num_ejercicios ?? 0,
    };
    setColeccion('rutinas', (actual) => [...actual, nueva]);
    return nueva;
  };

  const actualizarRutina = (idRutina, cambios) => {
    setColeccion('rutinas', (actual) =>
      actual.map((rutina) => rutina.id_rutina === idRutina
        ? {
            ...rutina,
            ...cambios,
            num_ejercicios: cambios.ejercicios?.length ?? cambios.num_ejercicios ?? rutina.num_ejercicios,
          }
        : rutina)
    );
  };

  const registrarUsuarioMock = (datosFormulario) => {
    const resultado = crearUsuarioMock(datos, datosFormulario);
    if (resultado.ok) setDatos({ ...datos });
    return resultado;
  };

  const registrarCuentaAdmin = (datosCuenta) => {
    const resultado = crearUsuarioMock(datos, datosCuenta);
    if (resultado.ok) setDatos({ ...datos });
    return resultado;
  };

  const actualizarUsuario = (idUsuario, cambios) => {
    const resultado = actualizarUsuarioMock(datos, idUsuario, cambios);
    if (resultado.ok) setDatos({ ...datos });
    return resultado;
  };

  const eliminarUsuario = (idUsuario) => {
    const resultado = eliminarUsuarioMock(datos, idUsuario);
    if (resultado.ok) setDatos({ ...datos });
    return resultado;
  };

  const resetMockDatabaseCompleta = () => {
    const inicial = resetMockDatabase();
    setDatos(inicial);
  };

  const eliminarRutina = (idRutina) =>
    setColeccion('rutinas', (actual) => actual.filter((rutina) => rutina.id_rutina !== idRutina));

  const inscribirClase = (idUsuario, idHorario) => {
    const reservaExistente = datos.reservasMock.find(
      (reserva) => reserva.id_usuario === idUsuario && reserva.id_horario === idHorario && reserva.estado === 'activa'
    );
    if (reservaExistente) return { ok: false, mensaje: 'Ya tienes inscrita esta clase.' };

    const horario = datos.horarios.find((item) => item.id_horario === idHorario);
    if (!horario) return { ok: false, mensaje: 'El horario no existe.' };
    if ((horario.num_cupo - horario.inscritos) <= 0) return { ok: false, mensaje: 'No quedan cupos disponibles.' };

    const reserva = {
      id_reserva: Math.max(0, ...datos.reservasMock.map((item) => item.id_reserva)) + 1,
      id_usuario: idUsuario,
      id_horario: idHorario,
      estado: 'activa',
      membresia_activa: true,
    };
    setDatos((actual) => ({
      ...actual,
      reservasMock: [...actual.reservasMock, reserva],
      horarios: actual.horarios.map((item) =>
        item.id_horario === idHorario ? { ...item, inscritos: item.inscritos + 1 } : item
      ),
    }));
    return { ok: true, reserva };
  };

  const cancelarInscripcion = (idReserva) => {
    const reserva = datos.reservasMock.find((item) => item.id_reserva === idReserva);
    if (!reserva) return;
    setDatos((actual) => ({
      ...actual,
      reservasMock: actual.reservasMock.map((item) =>
        item.id_reserva === idReserva ? { ...item, estado: 'cancelada' } : item
      ),
      horarios: actual.horarios.map((horario) =>
        horario.id_horario === reserva.id_horario
          ? { ...horario, inscritos: Math.max(0, horario.inscritos - 1) }
          : horario
      ),
    }));
  };

  const toggleSedeFavorita = (idUsuario, idSede) => {
    setDatos((actual) => {
      const existe = actual.sedesFavoritas?.some(
        (favorita) => favorita.id_usuario === idUsuario && favorita.id_sede === idSede
      );
      return {
        ...actual,
        sedesFavoritas: existe
          ? actual.sedesFavoritas.filter(
              (favorita) => !(favorita.id_usuario === idUsuario && favorita.id_sede === idSede)
            )
          : [...(actual.sedesFavoritas || []), { id_usuario: idUsuario, id_sede: idSede }],
      };
    });
  };

  const inscribirClaseUsuario = (idUsuario, horarioOClase) => {
    const horario = typeof horarioOClase === 'object'
      ? horarioOClase
      : datos.horarios.find((item) => item.id_horario === horarioOClase);
    if (!horario) return { ok: false, mensaje: 'El horario no existe.' };

    const idHorario = horario.id_horario;
    const duplicada = datos.reservasClases?.some(
      (reserva) => reserva.id_usuario === idUsuario &&
        reserva.id_horario === idHorario &&
        reserva.estado !== 'cancelada'
    );
    if (duplicada) return { ok: false, mensaje: 'Ya tienes inscrita esta clase.' };
    if ((horario.num_cupo - horario.inscritos) <= 0) return { ok: false, mensaje: 'No quedan cupos disponibles.' };

    const nuevaReserva = {
      id_reserva: Math.max(0, ...(datos.reservasClases || []).map((item) => item.id_reserva)) + 1,
      id_usuario: idUsuario,
      id_horario: idHorario,
      id_clase: horario.id_clase,
      id_sede: horario.id_sede,
      fecha_reserva: new Date().toISOString().slice(0, 10),
      estado: 'reservada',
    };
    setDatos((actual) => ({
      ...actual,
      reservasClases: [...(actual.reservasClases || []), nuevaReserva],
      reservasMock: [...(actual.reservasMock || []), {
        id_reserva: nuevaReserva.id_reserva,
        id_usuario: idUsuario,
        id_horario: idHorario,
        estado: 'activa',
        membresia_activa: true,
      }],
      horarios: actual.horarios.map((item) =>
        item.id_horario === idHorario ? { ...item, inscritos: item.inscritos + 1 } : item
      ),
    }));
    return { ok: true, reserva: nuevaReserva };
  };

  const cancelarReservaUsuario = (idReserva) => {
    setDatos((actual) => {
      const reserva = (actual.reservasClases || []).find((item) => item.id_reserva === idReserva);
      return {
        ...actual,
        reservasClases: (actual.reservasClases || []).map((item) =>
          item.id_reserva === idReserva ? { ...item, estado: 'cancelada' } : item
        ),
        reservasMock: (actual.reservasMock || []).map((item) =>
          item.id_reserva === idReserva ? { ...item, estado: 'cancelada' } : item
        ),
        horarios: reserva
          ? actual.horarios.map((horario) =>
              horario.id_horario === reserva.id_horario
                ? { ...horario, inscritos: Math.max(0, horario.inscritos - 1) }
                : horario
            )
          : actual.horarios,
      };
    });
  };

  const actualizarPerfilUsuario = (idUsuario, cambios) => {
    setDatos((actual) => ({
      ...actual,
      usuarios: (actual.usuarios || []).map((usuario) =>
        usuario.id_usuario === idUsuario
          ? { ...usuario, nombre: cambios.nombre ?? usuario.nombre, apellido: cambios.apellido ?? usuario.apellido,
              telefono: cambios.telefono ?? usuario.telefono, tipo_doc: cambios.tipo_doc ?? usuario.tipo_doc,
              num_doc: cambios.num_doc ?? usuario.num_doc, email: cambios.email ?? usuario.email }
          : usuario
      ),
    }));
  };

  const seleccionarMembresia = (idUsuario, plan) => {
    setDatos((actual) => ({
      ...actual,
      membresiasUsuario: [
        ...(actual.membresiasUsuario || []).filter((membresia) => membresia.id_usuario !== idUsuario),
        {
          id_membresia: Math.max(0, ...(actual.membresiasUsuario || []).map((item) => item.id_membresia)) + 1,
          id_usuario: idUsuario,
          id_plan: plan.id_plan,
          nombre: plan.nombre,
          precio: plan.precio,
          clases: plan.clases,
          estado: 'activa',
          fecha_inicio: new Date().toISOString().slice(0, 10),
        },
      ],
    }));
  };

  const resetDatosMock = () => setDatos(datosIniciales());

  const value = useMemo(() => ({
    ...datos,
    crearSede,
    actualizarSede,
    eliminarSede,
    asignarClase,
    quitarClase,
    crearClase,
    actualizarClase,
    crearRutina,
    actualizarRutina,
    eliminarRutina,
    inscribirClase,
    cancelarInscripcion,
    toggleSedeFavorita,
    inscribirClaseUsuario,
    cancelarReservaUsuario,
    actualizarPerfilUsuario,
    seleccionarMembresia,
    resetDatosMock,
    registrarUsuarioMock,
    registrarCuentaAdmin,
    actualizarUsuario,
    eliminarUsuario,
    resetMockDatabase: resetMockDatabaseCompleta,
  }), [datos]);

  return <GymDataContext.Provider value={value}>{children}</GymDataContext.Provider>;
}

export const useGymData = () => {
  const context = useContext(GymDataContext);
  if (!context) throw new Error('useGymData debe utilizarse dentro de GymDataProvider');
  return context;
};
