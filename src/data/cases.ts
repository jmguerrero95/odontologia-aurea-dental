export interface ClinicalCase {
  id: string;
  title: string;
  category: 'carillas' | 'ortodoncia' | 'blanqueamiento' | 'implantes';
  categoryLabel: string;
  sessions: string;
  duration: string;
  shade: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  technique: string;
  doctorId: string;
  doctorName: string;
  patientQuote: string;
}

export const CLINICAL_CASES: ClinicalCase[] = [
  {
    id: 'case-1',
    title: 'Carillas E-Max + Aclaramiento',
    category: 'carillas',
    categoryLabel: 'Carillas E-Max',
    sessions: '2 sesiones',
    duration: '10 días',
    shade: 'Tono BL4 Natural',
    beforeImage: 'images/ba_before_1.jpg',
    afterImage: 'images/ba_after_1.jpg',
    description: 'Micro-carillas ultradelgadas de disilicato de litio preservando la translucidez incisal del esmalte natural.',
    technique: 'Mock-up 3D + 8 carillas E-Max de 0.3 mm',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Valentina Morales',
    patientQuote: 'Nadie nota que llevo carillas, todos me dicen que me veo radiante y descansada.',
  },
  {
    id: 'case-2',
    title: 'Rehabilitación Estética Superior',
    category: 'blanqueamiento',
    categoryLabel: 'Blanqueamiento',
    sessions: '3 sesiones',
    duration: '14 días',
    shade: '4 tonos menos',
    beforeImage: 'images/ba_before_2.jpg',
    afterImage: 'images/ba_after_2.jpg',
    description: 'Cierre de micro-espacios, nivelación simétrica del arco gingival con láser de diodo y aclaramiento LED.',
    technique: 'Láser de diodo + AirFlow® + LED biomimético',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Valentina Morales',
    patientQuote: 'Cero sensibilidad durante y después del tratamiento. Valió cada minuto.',
  },
  {
    id: 'case-3',
    title: 'Ortodoncia Invisible + LED',
    category: 'ortodoncia',
    categoryLabel: 'Ortodoncia Invisible',
    sessions: '9 meses',
    duration: '18 alineadores',
    shade: 'Tono B1 Luminoso',
    beforeImage: 'images/ba_before_3.jpg',
    afterImage: 'images/ba_after_3.jpg',
    description: 'Alineación integral con 18 pares de alineadores transparentes y acabado biomimético con aclaramiento suave.',
    technique: 'Invisalign® + Escaneo iTero 5D + Retención Vivera',
    doctorId: 'doc-camila',
    doctorName: 'Dra. Camila Restrepo',
    patientQuote: 'Trabajé frente a cámaras todo el proceso y nadie notó los alineadores.',
  },
  {
    id: 'case-4',
    title: 'Diseño de Sonrisa Integral',
    category: 'implantes',
    categoryLabel: 'Implantes',
    sessions: '4 sesiones',
    duration: '3 semanas',
    shade: 'Tono BL4',
    beforeImage: 'images/ba_before_4.jpg',
    afterImage: 'images/ba_after_4.jpg',
    description: 'Recuperación armónica completa con implante guiado y carillas de equilibrio oclusal validadas en mock-up.',
    technique: 'Implante Straumann® CBCT + Coronas en Zirconio',
    doctorId: 'doc-andres',
    doctorName: 'Dr. Andrés Castellanos',
    patientQuote: 'Volver a sonreír sin taparme la boca en fotos cambió mi seguridad por completo.',
  },
];
