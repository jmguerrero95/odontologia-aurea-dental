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
  rating: string;
  reviewsCount: number;
  languages: string[];
  specialties: string[];
  bio: string;
  availability: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-valentina',
    name: 'Dra. Valentina Morales',
    role: 'Directora Clínica & Diseño de Sonrisa DSD',
    shortRole: 'Directora Clínica',
    image: 'images/doc_1.jpg',
    credentials: 'Rehabilitación Oral & DSD Master · Univ. Javeriana · 14 años exp.',
    university: 'Pontificia Universidad Javeriana · DSD Spain',
    experienceYears: 14,
    registry: 'RETHUS · RM 114.209',
    rating: '5.0',
    reviewsCount: 318,
    languages: ['Español', 'Inglés'],
    specialties: ['Diseño de Sonrisa 3D', 'Carillas E-Max', 'Rehabilitación Estética'],
    bio: 'Referente en odontología biomimética y proporciones faciales naturales. Su filosofía evita sonrisas artificiales y prioriza siempre la conservación del esmalte sano.',
    availability: 'Lun, Mar, Jue y Vie · 8:00 AM – 6:00 PM',
  },
  {
    id: 'doc-andres',
    name: 'Dr. Andrés Castellanos',
    role: 'Implantología Guiada & Cirugía Oral 3D',
    shortRole: 'Implantología',
    image: 'images/doc_2.jpg',
    credentials: 'Cirugía Oral & Implantes Straumann® · Univ. Nacional · 12 años exp.',
    university: 'Universidad Nacional de Colombia · Fellowship ITI',
    experienceYears: 12,
    registry: 'RETHUS · RM 98.412',
    rating: '4.9',
    reviewsCount: 214,
    languages: ['Español', 'Inglés'],
    specialties: ['Implantes CBCT', 'Regeneración Ósea', 'ATM & Bruxismo'],
    bio: 'Especialista en cirugía guiada mínimamente invasiva y carga inmediata. Más de 2.800 implantes colocados con una tasa de éxito documentada del 98.7%.',
    availability: 'Lun, Mié y Vie · 9:00 AM – 7:00 PM',
  },
  {
    id: 'doc-camila',
    name: 'Dra. Camila Restrepo',
    role: 'Ortodoncia Invisible Diamond & Odontopediatría',
    shortRole: 'Ortodoncia 3D',
    image: 'images/doc_3.jpg',
    credentials: 'Invisalign® Diamond Provider · Univ. CES · 10 años exp.',
    university: 'Universidad CES Medellín · Certificación iTero',
    experienceYears: 10,
    registry: 'RETHUS · RM 121.087',
    rating: '5.0',
    reviewsCount: 186,
    languages: ['Español', 'Inglés', 'Francés'],
    specialties: ['Ortodoncia Invisible', 'Ortopedia Infantil', 'Odontopediatría Calm'],
    bio: 'Combina biomecánica digital avanzada con un trato sumamente empático tanto con adultos ejecutivos como con niños en su primera consulta.',
    availability: 'Mar, Mié, Jue y Sáb · 8:00 AM – 3:00 PM',
  },
  {
    id: 'doc-santiago',
    name: 'Dr. Santiago Pardo',
    role: 'Endodoncia Microscópica & Urgencias Clínicas',
    shortRole: 'Endodoncia',
    image: 'images/doc_4.jpg',
    credentials: 'Microscopía Endodóntica Zeiss · Univ. El Bosque · 16 años exp.',
    university: 'Universidad El Bosque · Miembro AAE',
    experienceYears: 16,
    registry: 'RETHUS · RM 84.530',
    rating: '4.9',
    reviewsCount: 124,
    languages: ['Español'],
    specialties: ['Endodoncia Zeiss', 'Urgencias 24/7', 'Profilaxis AirFlow®'],
    bio: 'Dedicado a salvar piezas dentales complejas bajo magnificación 25x y protocolos indoloros. Lidera nuestro equipo de atención prioritaria 24/7.',
    availability: 'Lun a Sáb · Turnos de guardia 24/7',
  },
];
