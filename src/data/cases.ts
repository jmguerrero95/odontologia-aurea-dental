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
    title: 'Rehabilitación Estética Superior',
    category: 'blanqueamiento',
    categoryLabel: 'Aclaramiento',
    sessions: '3 sesiones',
    duration: '14 días',
    shade: 'Tono progresivo',
    beforeImage: 'images/ba_before_2.jpg',
    afterImage: 'images/ba_after_2.jpg',
    description: 'Ajuste de bordes desgastados, armonización gingival conservadora y protocolo de aclaramiento LED con remineralización.',
    technique: 'Profilaxis AirFlow + aclaramiento LED + resina microhíbrida',
    doctorId: 'doc-valentina',
    doctorName: 'Dra. Paula Herrera',
    patientQuote: 'Me indicaron qué esperar con la sensibilidad y todo salió muy cómodo.',
  },
  {
    id: 'case-3',
    title: 'Ortodoncia Invisible + Aclaramiento',
    category: 'ortodoncia',
    categoryLabel: 'Ortodoncia Invisible',
    sessions: '9 meses',
    duration: '18 alineadores',
    shade: 'Tono natural',
    beforeImage: 'images/ba_before_3.jpg',
    afterImage: 'images/ba_after_3.jpg',
    description: 'Alineación progresiva con 18 etapas de alineadores removibles y acabado final con higiene clínica y aclaramiento suave.',
    technique: 'Alineadores removibles + escaneo iTero 5D + retención',
    doctorId: 'doc-camila',
    doctorName: 'Dra. Marcela Pineda',
    patientQuote: 'Pude asistir a reuniones y presentaciones con total comodidad durante todo el proceso.',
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
