export interface Curso {
  id: number;
  titulo: string;
  icono: string;
  descripcion: string;
  lecciones: string[];
}

export const CURSOS: Curso[] = [
  {
    id: 1,
    titulo: 'Matemáticas',
    icono: '🔢',
    descripcion: 'Números, operaciones y problemas básicos.',
    lecciones: ['Suma y resta', 'Multiplicación', 'Fracciones'],
  },
  {
    id: 2,
    titulo: 'Lengua y Literatura',
    icono: '📖',
    descripcion: 'Lectura, ortografía y redacción.',
    lecciones: ['El sustantivo', 'Uso de la tilde', 'Redacción de cuentos'],
  },
  {
    id: 3,
    titulo: 'Ciencias Naturales',
    icono: '🔬',
    descripcion: 'Seres vivos, ecosistemas y cuerpo humano.',
    lecciones: ['Las plantas', 'El ciclo del agua', 'El cuerpo humano'],
  },
  {
    id: 4,
    titulo: 'Estudios Sociales',
    icono: '🌎',
    descripcion: 'Historia, geografía y cultura.',
    lecciones: ['Regiones del Ecuador', 'Culturas ancestrales', 'Los mapas'],
  },
];