export interface Doctor {
  id: string;
  name: string;
  role: string;
  shortRole: string;
  image: string;
  credentials: string;
  university: string;
  experienceYears: number;
  registry: string;
  languages: string[];
  specialties: string[];
  bio: string;
  availability: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-valentina',
    name: 'Dra. Paula Herrera',
    role: 'Directora Clínica & Rehabilitación Estética',
    shortRole: 'Directora Clínica',
    image: 'images/doc_1.jpg',
    credentials: 'Rehabilitación Oral & Estética Dental · Univ. Javeriana · 11 años exp.',
    university: 'Pontificia Universidad Javeriana',
    experienceYears: 11,
    registry: 'Registro prof. ilustrativo · RM 114.209',
    languages: ['Español', 'Inglés'],
    specialties: ['Diseño de Sonrisa 3D', 'Carillas E-Max', 'Rehabilitación Estética'],
    bio: 'Enfocada en odontología biomimética y proporciones faciales naturales. Prioriza siempre la conservación del esmalte sano y la planificación digital previa.',
    availability: 'Lun, Mar, Jue y Vie · 8:00 a. m. – 6:00 p. m.',
  },
  {
    id: 'doc-andres',
    name: 'Dr. Juan David Quintero',
    role: 'Implantología Guiada & Cirugía Oral',
    shortRole: 'Implantología',
    image: 'images/doc_2.jpg',
    credentials: 'Cirugía Oral e Implantología · Univ. Nacional · 9 años exp.',
    university: 'Universidad Nacional de Colombia',
    experienceYears: 9,
    registry: 'Registro prof. ilustrativo · RM 98.412',
    languages: ['Español', 'Inglés'],
    specialties: ['Implantes CBCT', 'Regeneración Ósea', 'ATM & Bruxismo'],
    bio: 'Especialista en cirugía guiada mínimamente invasiva y rehabilitación sobre implantes. Planifica cada caso con tomografía 3D para reducir tiempos de recuperación.',
    availability: 'Lun, Mié y Vie · 9:00 a. m. – 7:00 p. m.',
  },
  {
    id: 'doc-camila',
    name: 'Dra. Marcela Pineda',
    role: 'Ortodoncia Invisible & Odontopediatría',
    shortRole: 'Ortodoncia 3D',
    image: 'images/doc_3.jpg',
    credentials: 'Ortodoncia & Ortopedia Maxilar · Univ. CES · 8 años exp.',
    university: 'Universidad CES Medellín',
    experienceYears: 8,
    registry: 'Registro prof. ilustrativo · RM 121.087',
    languages: ['Español', 'Inglés', 'Francés'],
    specialties: ['Ortodoncia Invisible', 'Ortopedia Infantil', 'Odontopediatría'],
    bio: 'Acompaña tratamientos de alineadores transparentes en adultos y consultas preventivas amables para niños y adolescentes.',
    availability: 'Mar, Mié, Jue y Sáb · 8:00 a. m. – 3:00 p. m.',
  },
  {
    id: 'doc-santiago',
    name: 'Dr. Felipe Rincón',
    role: 'Endodoncia Microscópica & Urgencias',
    shortRole: 'Endodoncia',
    image: 'images/doc_4.jpg',
    credentials: 'Endodoncia & Magnificación Óptica · Univ. El Bosque · 12 años exp.',
    university: 'Universidad El Bosque',
    experienceYears: 12,
    registry: 'Registro prof. ilustrativo · RM 84.530',
    languages: ['Español'],
    specialties: ['Endodoncia con microscopio', 'Urgencias 24/7', 'Profilaxis AirFlow'],
    bio: 'Dedicado a preservar piezas dentales comprometidas mediante magnificación óptica y protocolos anestésicos orientados al confort del paciente.',
    availability: 'Lun a Sáb · Turnos de guardia fuera de horario',
  },
];
