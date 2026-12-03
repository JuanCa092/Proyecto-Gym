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
    imagen_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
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
    imagen_url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80',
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
    imagen_url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80',
    estado: 'activo',
    id_clases_asignadas: [204],
  },
]

export const USUARIOS_INICIALES = [
  { id_usuario: 1, nombre: 'María', apellido: 'García', email: 'maria.garcia@email.com', telefono: '+57 310 456 7890', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 2, nombre: 'Juan', apellido: 'Rodríguez', email: 'juan.rodriguez@email.com', telefono: '+57 321 567 8901', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 3, nombre: 'Sofía', apellido: 'Martínez', email: 'sofia.martinez@email.com', telefono: '+57 300 678 9012', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 4, nombre: 'Andrés', apellido: 'López', email: 'andres.lopez@email.com', telefono: '+57 315 789 0123', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 5, nombre: 'Laura', apellido: 'Sánchez', email: 'laura.sanchez@email.com', telefono: '+57 312 890 1234', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 6, nombre: 'Carlos', apellido: 'Pérez', email: 'carlos.perez@email.com', telefono: '+57 317 901 2345', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 7, nombre: 'Valentina', apellido: 'Torres', email: 'valentina.torres@email.com', telefono: '+57 320 012 3456', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 8, nombre: 'Daniel', apellido: 'Herrera', email: 'daniel.herrera@email.com', telefono: '+57 318 123 4567', rol: 'CLIENTE', estado: 'activo' },
  { id_usuario: 9, nombre: 'Carlos', apellido: 'Mendoza', email: 'carlos.mendoza@gymlocator.com', telefono: '+57 310 222 3344', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Fitness General' },
  { id_usuario: 10, nombre: 'Luisa', apellido: 'Fernández', email: 'luisa.fernandez@gymlocator.com', telefono: '+57 315 333 4455', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Fitness General' },
  { id_usuario: 11, nombre: 'Fernando', apellido: 'Castro', email: 'fernando.castro@gymlocator.com', telefono: '+57 320 444 5566', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Musculación' },
  { id_usuario: 12, nombre: 'Camilo', apellido: 'Suárez', email: 'camilo.suarez@gymlocator.com', telefono: '+57 317 555 6677', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Musculación' },
  { id_usuario: 13, nombre: 'Valentina', apellido: 'Cárdenas', email: 'valentina.cardenas@gymlocator.com', telefono: '+57 312 666 7788', rol: 'ENTRENADOR', estado: 'activo', especializacion: 'Yoga' },
  { id_usuario: 14, nombre: 'Administrador', apellido: '', email: 'admin@gymlocator.com', telefono: '+57 601 000 0001', rol: 'ADMIN', estado: 'activo' },
  { id_usuario: 15, nombre: 'Laura', apellido: 'Ospina', email: 'laura.ospina@gymlocator.com', telefono: '+57 601 000 0002', rol: 'ADMIN', estado: 'activo' },
]
