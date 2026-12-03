import { useState } from 'react';
import { Dumbbell, Clock, ChevronRight, Sun, User } from 'lucide-react';

const CATEGORIAS = [
  'Todas', 'Bíceps', 'Tríceps', 'Pecho', 'Espalda',
  'Hombros', 'Piernas', 'Abdomen', 'Funcional', 'Calistenia'
];

const RUTINAS_MOCK = [
  {
    id: 1,
    titulo: 'Bíceps Básico',
    categoria: 'Bíceps',
    descripcion: 'Rutina introductoria para desarrollar los bíceps con curl clásico y variantes. Ideal para quienes buscan una base sólida.',
    nivel: 'Principiante',
    duracion: '35 min',
    ejercicios: 4,
  },
  {
    id: 2,
    titulo: 'Bíceps Peak Builder',
    categoria: 'Bíceps',
    descripcion: 'Rutina orientada a desarrollar el pico del bíceps con énfasis en el bíceps largo mediante ángulos inclinados.',
    nivel: 'Intermedio',
    duracion: '45 min',
    ejercicios: 4,
  },
  {
    id: 3,
    titulo: 'Bíceps Avanzado + Superset',
    categoria: 'Bíceps',
    descripcion: 'Rutina de alta intensidad con supersets y técnicas de intensidad como drop sets para estimular al máximo.',
    nivel: 'Avanzado',
    duracion: '50 min',
    ejercicios: 3,
  },
  {
    id: 4,
    titulo: 'Tríceps Fundamentos',
    categoria: 'Tríceps',
    descripcion: 'Rutina base para desarrollar los tres cabezas del tríceps con press y extensiones.',
    nivel: 'Principiante',
    duracion: '35 min',
    ejercicios: 4,
  },
  {
    id: 5,
    titulo: 'Tríceps Masa y Definición',
    categoria: 'Tríceps',
    descripcion: 'Combina ejercicios compuestos y de aislamiento para agregar masa y definición a los tríceps.',
    nivel: 'Intermedio',
    duracion: '45 min',
    ejercicios: 4,
  },
  {
    id: 6,
    titulo: 'Pecho Completo Principiante',
    categoria: 'Pecho',
    descripcion: 'Rutina introductoria para desarrollar el pectoral mayor con press y sus variantes.',
    nivel: 'Principiante',
    duracion: '40 min',
    ejercicios: 4,
  },
  {
    id: 7,
    titulo: 'Pecho Fuerza',
    categoria: 'Pecho',
    descripcion: 'Sesión centrada en ejercicios básicos para mejorar fuerza y volumen del pecho.',
    nivel: 'Intermedio',
    duracion: '50 min',
    ejercicios: 5,
  },
  {
    id: 8,
    titulo: 'Espalda V-Taper',
    categoria: 'Espalda',
    descripcion: 'Rutina para desarrollar amplitud y grosor de espalda mediante remo y dominadas.',
    nivel: 'Intermedio',
    duracion: '45 min',
    ejercicios: 5,
  },
  {
    id: 9,
    titulo: 'Espalda Principiante',
    categoria: 'Espalda',
    descripcion: 'Plan básico con movimientos guiados para fortalecer espalda y mejorar postura.',
    nivel: 'Principiante',
    duracion: '35 min',
    ejercicios: 4,
  },
  {
    id: 10,
    titulo: 'Hombros 3D',
    categoria: 'Hombros',
    descripcion: 'Entrenamiento completo para trabajar deltoides anterior, lateral y posterior.',
    nivel: 'Intermedio',
    duracion: '40 min',
    ejercicios: 5,
  },
  {
    id: 11,
    titulo: 'Piernas de Acero',
    categoria: 'Piernas',
    descripcion: 'Rutina integral de sentadilla, prensa y peso muerto para tren inferior.',
    nivel: 'Avanzado',
    duracion: '55 min',
    ejercicios: 6,
  },
  {
    id: 12,
    titulo: 'Piernas Principiante',
    categoria: 'Piernas',
    descripcion: 'Base segura para desarrollar fuerza y estabilidad en piernas y glúteos.',
    nivel: 'Principiante',
    duracion: '40 min',
    ejercicios: 4,
  },
  {
    id: 13,
    titulo: 'Abdomen Definido',
    categoria: 'Abdomen',
    descripcion: 'Circuito progresivo para mejorar estabilidad, fuerza y definición abdominal.',
    nivel: 'Intermedio',
    duracion: '30 min',
    ejercicios: 5,
  },
  {
    id: 14,
    titulo: 'Core Funcional',
    categoria: 'Funcional',
    descripcion: 'Trabajo de fuerza completa usando movimientos funcionales y control corporal.',
    nivel: 'Intermedio',
    duracion: '35 min',
    ejercicios: 6,
  },
  {
    id: 15,
    titulo: 'Movilidad y Potencia',
    categoria: 'Funcional',
    descripcion: 'Sesión dinámica para mejorar movilidad, coordinación y potencia.',
    nivel: 'Avanzado',
    duracion: '45 min',
    ejercicios: 7,
  },
  {
    id: 16,
    titulo: 'Calistenia Básica',
    categoria: 'Calistenia',
    descripcion: 'Introducción al peso corporal con dominadas asistidas, flexiones y sentadillas.',
    nivel: 'Principiante',
    duracion: '35 min',
    ejercicios: 5,
  },
  {
    id: 17,
    titulo: 'Calistenia Full Body',
    categoria: 'Calistenia',
    descripcion: 'Circuito avanzado de peso corporal para fuerza y resistencia en todo el cuerpo.',
    nivel: 'Avanzado',
    duracion: '50 min',
    ejercicios: 7,
  },
];

function getNivelBadge(nivel) {
  switch (nivel) {
    case 'Principiante':
      return 'bg-emerald-50 text-emerald-600 border-emerald-200';
    case 'Intermedio':
      return 'bg-amber-50 text-amber-600 border-amber-200';
    case 'Avanzado':
      return 'bg-rose-50 text-rose-600 border-rose-200';
    default:
      return 'bg-gray-100 text-gray-600';
  }
}

export default function RutinasPage() {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const rutinasFiltradas =
    categoriaActiva === 'Todas'
      ? RUTINAS_MOCK
      : RUTINAS_MOCK.filter((rutina) => rutina.categoria === categoriaActiva);

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <nav className="bg-[#0B0B0B] text-white px-6 py-4 flex justify-between items-center">
        <div className="max-w-6xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-yellow-400 hover:text-yellow-300"
              aria-label="Cambiar tema"
              border-color="yellow-400"
            >
              <Sun size={18} />
            </button>
            <span className="text-yellow-400 font-bold text-xl tracking-tight">
              GymLocator
            </span>
          </div>
          <button
            type="button"
            className="bg-[#FFC107] hover:bg-yellow-500 text-black font-semibold text-sm px-4 py-2 rounded-lg flex items-center gap-2 transition"
          >
            <User size={16} />
            Mi Cuenta
          </button>
        </div>
      </nav>

      <header className="bg-linear-to-b from-[#9E9E9E] via-[#D6D6D6] to-white pt-10 pb-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs uppercase tracking-wider mb-2 drop-shadow-sm">
            <Dumbbell size={14} />
            <span>ENTRENAMIENTOS</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            Rutinas de entrenamiento
          </h1>
          <p className="text-gray-700 text-sm md:text-base max-w-xl mb-4">
            Encuentra el plan perfecto según tu grupo muscular y nivel. Guarda tus favoritas para acceder rápidamente desde tu perfil.
          </p>
          <span className="text-xs font-medium text-gray-600">
            {rutinasFiltradas.length} rutinas disponibles
          </span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {CATEGORIAS.map((categoria) => (
            <button
              key={categoria}
              type="button"
              onClick={() => setCategoriaActiva(categoria)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition border ${
                categoriaActiva === categoria
                  ? 'bg-[#FFC107] text-black border-[#FFC107] font-semibold shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-500 mb-4">
          {rutinasFiltradas.length} rutinas en total
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rutinasFiltradas.map((rutina) => (
            <div
              key={rutina.id}
              className="group border border-gray-200 rounded-2xl p-5 bg-white hover:shadow-md hover:border-yellow-400 transition flex flex-col justify-between">
              <div>
                <span className="inline-block bg-amber-50 text-amber-600 border border-amber-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-3">
                  {rutina.categoria}
                </span>

                <h2 className="text-base font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition">
                  {rutina.titulo}
                </h2>

                <p className="text-xs text-gray-500 line-clamp-2 mb-5 leading-relaxed">
                  {rutina.descripcion}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 text-[11px] text-gray-500 mb-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full border font-medium ${getNivelBadge(
                      rutina.nivel
                    )}`}
                  >
                    {rutina.nivel}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} className="text-yellow-500" />
                    {rutina.duracion}
                  </span>
                  <span className="flex items-center gap-1">
                    <Dumbbell size={12} className="text-yellow-500" />
                    {rutina.ejercicios} ejercicios
                  </span>
                </div>
                <div className="flex justify-end text-gray-400 group-hover:text-gray-800 transition">
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
} 