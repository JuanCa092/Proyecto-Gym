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

export const ENTRENADORES = []

export const CLASES_INICIALES = []

export const SEDES_INICIALES = []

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

export const HORARIOS_INICIALES = []

export const RUTINAS_INICIALES = []

export const RESERVAS_INICIALES = []
