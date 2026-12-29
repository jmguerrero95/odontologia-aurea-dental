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
    name: 'Mariana Córdoba',
    initials: 'MC',
    treatment: 'Diseño de Sonrisa 3D',
    date: 'Hace 2 semanas',
    rating: 5,
    quote: 'Ver el mock-up en mi propia boca antes de decidir me dio paz total. El resultado se ve increíblemente natural y el trato es de otro nivel.',
  },
  {
    id: 'rev-2',
    name: 'Jorge Luis Medina',
    initials: 'JL',
    treatment: 'Implantología Guiada CBCT',
    date: 'Hace 1 mes',
    rating: 5,
    quote: 'Tenía pánico a los odontólogos desde niño. Con la guía 3D y sedación consciente no sentí absolutamente nada y al otro día trabajé normal.',
  },
  {
    id: 'rev-3',
    name: 'Sofía Paternina',
    initials: 'SP',
    treatment: 'Ortodoncia Invisible',
    date: 'Hace 1 mes',
    rating: 5,
    quote: 'Puntualidad británica, seguimiento desde el Portal del Paciente y una clínica que parece un hotel boutique. 100% recomendada.',
  },
  {
    id: 'rev-4',
    name: 'Alejandro Ríos',
    initials: 'AR',
    treatment: 'Urgencia Nocturna 24/7',
    date: 'Hace 3 semanas',
    rating: 5,
    quote: 'Se me fracturó un diente un domingo en la noche. Me atendieron en menos de una hora y salí con un provisional impecable.',
  },
  {
    id: 'rev-5',
    name: 'Carolina Nieto',
    initials: 'CN',
    treatment: 'Odontopediatría Calm',
    date: 'Hace 2 meses',
    rating: 5,
    quote: 'Mi hijo de 6 años salió feliz pidiendo volver. La Dra. Camila tiene una paciencia increíble y cero estrés para los papás.',
  },
  {
    id: 'rev-6',
    name: 'David Henao',
    initials: 'DH',
    treatment: 'Turismo Dental VIP',
    date: 'Hace 2 meses',
    rating: 5,
    quote: 'Viajé desde Miami y en 6 días completé todo mi tratamiento con el mismo nivel o mejor que en EE. UU., ahorrando más del 60%.',
  },
];
