import { SPECIALTIES } from '../data/adminData.js'

export const ESPECIALIDADES = SPECIALTIES

export const LOCALIDADES_BOGOTA = [
  'Chapinero',
  'Usaquén',
  'Suba',
  'Teusaquillo',
  'Engativá',
  'Fontibón',
]

export const HORARIOS = [
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '17:00',
  '18:00',
  '19:00',
]

export const DURACIONES = ['30 min', '45 min', '60 min', '90 min']
export const NIVELES = ['Todos los niveles', 'Principiante', 'Intermedio', 'Avanzado']

export const ENTRENADORES = [
  { id_empleado: 301, nombre: 'Laura Méndez', especialidad: 'Musculación', bio: 'Fuerza y acondicionamiento' },
  { id_empleado: 302, nombre: 'Andrés Rojas', especialidad: 'Yoga', bio: 'Yoga y movilidad' },
  { id_empleado: 303, nombre: 'Camila Torres', especialidad: 'Funcional', bio: 'Entrenamiento funcional' },
  { id_empleado: 304, nombre: 'Mateo Díaz', especialidad: 'CrossFit', bio: 'Acondicionamiento físico' },
]

export const CLASES_INICIALES = [
  {
    id_clase: 201,
    nombre: 'Fuerza total',
    descripcion: 'Entrenamiento de fuerza para todo el cuerpo.',
    especialidad: 'Musculación',
    horario: '07:00',
    id_empleado: 301,
    nombre_entrenador: 'Laura Méndez',
    duracion: '60 min',
    nivel: 'Intermedio',
  },
  {
    id_clase: 202,
    nombre: 'Yoga flow',
    descripcion: 'Secuencia dinámica enfocada en movilidad y respiración.',
    especialidad: 'Yoga',
    horario: '09:00',
    id_empleado: 302,
    nombre_entrenador: 'Andrés Rojas',
    duracion: '45 min',
    nivel: 'Todos los niveles',
  },
  {
    id_clase: 203,
    nombre: 'Circuito funcional',
    descripcion: 'Circuitos para mejorar resistencia, coordinación y fuerza.',
    especialidad: 'Funcional',
    horario: '18:00',
    id_empleado: 303,
    nombre_entrenador: 'Camila Torres',
    duracion: '60 min',
    nivel: 'Principiante',
  },
  {
    id_clase: 204,
    nombre: 'Cross training',
    descripcion: 'Trabajo de acondicionamiento con ejercicios variados.',
    especialidad: 'CrossFit',
    horario: '19:00',
    id_empleado: 304,
    nombre_entrenador: 'Mateo Díaz',
    duracion: '60 min',
    nivel: 'Avanzado',
  },
]

export const SEDES_INICIALES = [
  {
    id_sede: 101,
    nombre: 'GymLocator Chapinero',
    especialidad: 'Musculación',
    localidad: 'Chapinero',
    direccion: 'Carrera 13 # 45-20',
    telefono: '+57 601 555 0101',
    horario: 'Lun - Vie: 6:00 - 22:00',
    descripcion: 'Sede equipada para entrenamiento de fuerza y acondicionamiento.',
    imagen_url: '/images/sede-chapinero.jpg',
    estado: 'activo',
    id_clases_asignadas: [201, 203],
  },
  {
    id_sede: 102,
    nombre: 'GymLocator Usaquén',
    especialidad: 'Yoga',
    localidad: 'Usaquén',
    direccion: 'Calle 120 # 7-45',
    telefono: '+57 601 555 0102',
    horario: 'Lun - Sáb: 6:00 - 21:00',
    descripcion: 'Un espacio amplio para clases grupales y movilidad.',
    imagen_url: '/images/sede-usaquen.jpg',
    estado: 'activo',
    id_clases_asignadas: [202],
  },
  {
    id_sede: 103,
    nombre: 'GymLocator Teusaquillo',
    especialidad: 'Funcional',
    localidad: 'Teusaquillo',
    direccion: 'Avenida 26 # 35-18',
    telefono: '+57 601 555 0103',
    horario: 'Lun - Vie: 5:30 - 22:00',
    descripcion: 'Entrenamiento funcional para todos los niveles.',
    imagen_url: '/images/sede-teusaquillo.jpg',
    estado: 'activo',
    id_clases_asignadas: [204],
  },
]

export const USUARIOS_INICIALES = [
  {
    id_usuario: 1,
    nombre: 'Admin',
    apellido: 'GymLocator',
    tipo_doc: 'CC',
    num_doc: '1000000001',
    email: 'admin@gymlocator.com',
    telefono: '3000000001',
    password: 'Admin123*',
    rol: 'ADMIN',
    estado: 1,
    intentos_fallidos: 0,
    bloqueado: 0,
    esSuperAdmin: true,
    created_at: '2026-01-01T00:00:00.000Z',
  },
]

export const HORARIOS_INICIALES = [
  { id_horario: 1, id_clase: 201, id_sede: 101, horario: '07:00', num_cupo: 12, inscritos: 3, estado: 'activo' },
  { id_horario: 2, id_clase: 203, id_sede: 101, horario: '18:00', num_cupo: 10, inscritos: 4, estado: 'activo' },
  { id_horario: 3, id_clase: 202, id_sede: 102, horario: '09:00', num_cupo: 15, inscritos: 6, estado: 'activo' },
  { id_horario: 4, id_clase: 204, id_sede: 103, horario: '19:00', num_cupo: 8, inscritos: 2, estado: 'activo' },
]

export const RUTINAS_INICIALES = [
  {
    id_rutina: 1,
    id_usuario: 9,
    nombre: 'Full Body Principiante',
    categoria: 'Musculación',
    nivel: 'Principiante',
    duracion_min: 45,
    num_ejercicios: 4,
    descripcion: 'Rutina completa para iniciar entrenamiento de fuerza.',
    estado: 'activo',
    ejercicios: [
      { nombre: 'Sentadilla', series: 3, repeticiones: '12', descanso: '60 s' },
      { nombre: 'Flexiones', series: 3, repeticiones: '10', descanso: '45 s' },
      { nombre: 'Remo con banda', series: 3, repeticiones: '12', descanso: '60 s' },
      { nombre: 'Plancha', series: 3, repeticiones: '30 s', descanso: '30 s' },
    ],
  },
  {
    id_rutina: 2,
    id_usuario: 10,
    nombre: 'Movilidad y Yoga',
    categoria: 'Yoga',
    nivel: 'Todos los niveles',
    duracion_min: 60,
    num_ejercicios: 3,
    descripcion: 'Secuencia guiada para mejorar movilidad y respiración.',
    estado: 'activo',
    ejercicios: [
      { nombre: 'Saludo al sol', series: 3, repeticiones: '1 ronda', descanso: '30 s' },
      { nombre: 'Estiramiento de caderas', series: 2, repeticiones: '45 s', descanso: '15 s' },
      { nombre: 'Relajación final', series: 1, repeticiones: '5 min', descanso: '0 s' },
    ],
  },
]

export const RESERVAS_INICIALES = []
