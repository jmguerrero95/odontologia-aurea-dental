export interface ClinicalCase {
  id: string;
  title: string;
  category: 'carillas' | 'restauracion' | 'blanqueamiento' | 'implantes';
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
    shade: 'Tono B1 natural',
    beforeImage: 'images/ba_before_1.jpg',
    afterImage: 'images/ba_after_1.jpg',
    description: 'Micro-carillas ultradelgadas de disilicato de litio preservando la translucidez incisal del esmalte natural.',
    technique: 'Mock-up 3D + 8 carillas E-Max de 0.3 mm',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Paula Herrera',
    patientQuote: 'Quería un cambio sutil y natural, no una sonrisa demasiado blanca ni artificial.',
  },
  {
    id: 'case-2',
    title: 'Aclaramiento Biomimético LED',
    category: 'blanqueamiento',
    categoryLabel: 'Aclaramiento',
    sessions: '2 sesiones',
    duration: '10 días',
    shade: 'Aclaramiento natural',
    beforeImage: 'images/ba_before_2.jpg',
    afterImage: 'images/ba_after_2.jpg',
    description: 'Protocolo de aclaramiento clínico en consultorio con barrera gingival, gel remineralizante y seguimiento de sensibilidad.',
    technique: 'Profilaxis AirFlow + aclaramiento LED + desensibilizante',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Paula Herrera',
    patientQuote: 'Me indicaron qué esperar con la sensibilidad y el tono final quedó muy natural.',
  },
  {
    id: 'case-3',
    title: 'Restauración Estética de Incisivo Central',
    category: 'restauracion',
    categoryLabel: 'Restauración estética',
    sessions: '1–2 sesiones',
    duration: '1 semana',
    shade: 'Tono integrado',
    beforeImage: 'images/ba_before_3.jpg',
    afterImage: 'images/ba_after_3.jpg',
    description: 'Tratamiento conservador de pigmentación focal en diente anterior 11 mediante estratificación estética e igualación del esmalte vecino.',
    technique: 'Aclaramiento selectivo + resina/cerámica estética estratificada',
    doctorId: 'doc-camila',
    doctorName: 'Dra. Marcela Pineda',
    patientQuote: 'Ahora la mancha del diente frontal desapareció por completo y luce igual al resto.',
  },
  {
    id: 'case-4',
    title: 'Rehabilitación con Implante Guiado',
    category: 'implantes',
    categoryLabel: 'Implantes',
    sessions: '4 sesiones',
    duration: '3 semanas*',
    shade: 'Tono integrado',
    beforeImage: 'images/ba_before_4.jpg',
    afterImage: 'images/ba_after_4.jpg',
    description: 'Recuperación funcional y estética mediante cirugía guiada por tomografía CBCT y corona en zirconio fresado.',
    technique: 'Implante Straumann CBCT + corona en zirconio',
    doctorId: 'doc-andres',
    doctorName: 'Dr. Juan David Quintero',
    patientQuote: 'Volver a masticar con confianza y sonreír en fotos hizo una gran diferencia.',
  },
];
