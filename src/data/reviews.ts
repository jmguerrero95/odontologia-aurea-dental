export interface Review {
  id: string;
  name: string;
  initials: string;
  treatment: string;
  date: string;
  rating: number;
  quote: string;
}

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Diana Patricia Rojas',
    initials: 'DR',
    treatment: 'Diseño de Sonrisa 3D',
    date: 'Hace 2 semanas',
    rating: 5,
    quote: 'Poder probar el mock-up antes de decidir me dio muchísima tranquilidad. El resultado se ve acorde a mis facciones y nada artificial.',
  },
  {
    id: 'rev-2',
    name: 'Mauricio Galindo',
    initials: 'MG',
    treatment: 'Implantología Guiada CBCT',
    date: 'Hace 1 mes',
    rating: 5,
    quote: 'Posponía el implante por nervios. El Dr. Quintero me explicó cada paso con la tomografía y la recuperación fue mucho más llevadera de lo que esperaba.',
  },
  {
    id: 'rev-3',
    name: 'Andrea Salazar',
    initials: 'AS',
    treatment: 'Ortodoncia Invisible',
    date: 'Hace 1 mes',
    rating: 5,
    quote: 'Muy puntuales y organizados con las entregas de alineadores. El seguimiento desde el portal facilitó ajustar las citas cuando viajo por trabajo.',
  },
  {
    id: 'rev-4',
    name: 'Óscar Eduardo Vargas',
    initials: 'OV',
    treatment: 'Atención de Urgencia',
    date: 'Hace 3 semanas',
    rating: 5,
    quote: 'Se me fracturó un premolar un domingo por la tarde. Me orientaron por teléfono y me recibieron el mismo día para proteger la pieza.',
  },
  {
    id: 'rev-5',
    name: 'Lina María Buitrago',
    initials: 'LB',
    treatment: 'Odontopediatría',
    date: 'Hace 2 meses',
    rating: 5,
    quote: 'Mi hijo de 6 años se sintió escuchado y tranquilo durante toda la limpieza. Le explicaron el cepillado con mucha paciencia.',
  },
  {
    id: 'rev-6',
    name: 'Camilo Andrés Duarte',
    initials: 'CD',
    treatment: 'Rehabilitación Estética',
    date: 'Hace 2 meses',
    rating: 4,
    quote: 'Instalaciones limpias y presupuestos claros desde el inicio. Muy buena coordinación cuando tuve que cambiar una fecha por agenda laboral.',
  },
];
