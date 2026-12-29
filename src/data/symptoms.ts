export interface SymptomOption {
  id: string;
  label: string;
  shortDesc: string;
  recommendedTreatmentSlug: string;
  recommendedTitle: string;
  recommendedReason: string;
  duration: string;
  iconName: 'sparkle' | 'sliders' | 'tooth' | 'emergency' | 'heart' | 'baby';
  isEmergency?: boolean;
  toothZoneLabel: string;
}

export const SYMPTOMS: SymptomOption[] = [
  {
    id: 'sym-color',
    label: 'Mejorar forma y color',
    shortDesc: 'Dientes manchados, pequeños o desgastados',
    recommendedTreatmentSlug: 'diseno-de-sonrisa-3d',
    recommendedTitle: 'Diseño de Sonrisa 3D / Aclaramiento',
    recommendedReason: 'Con el escaneo iTero 5D y prueba mock-up en boca podrás elegir entre aclaramiento LED biomimético o micro-carillas E-Max.',
    duration: 'Valoración 45 min',
    iconName: 'sparkle',
    toothZoneLabel: 'Arcada superior estética',
  },
  {
    id: 'sym-align',
    label: 'Alinear sin brackets',
    shortDesc: 'Apiñamiento, espacios o mordida',
    recommendedTreatmentSlug: 'ortodoncia-invisible',
    recommendedTitle: 'Ortodoncia Invisible 3D',
    recommendedReason: 'Alineadores transparentes removibles con simulación digital del movimiento antes de fabricar tu primer par.',
    duration: '6–14 meses aprox.',
    iconName: 'sliders',
    toothZoneLabel: 'Alineación integral',
  },
  {
    id: 'sym-missing',
    label: 'Me falta una pieza dental',
    shortDesc: 'Reemplazo fijo y natural',
    recommendedTreatmentSlug: 'implantes-guiados-3d',
    recommendedTitle: 'Implante Guiado CBCT 3D',
    recommendedReason: 'Implante suizo Straumann® planificado con tomografía 3D para cirugía precisa, recuperación rápida y corona de aspecto natural.',
    duration: '1 cirugía guiada',
    iconName: 'tooth',
    toothZoneLabel: 'Premolares / molares / frente',
  },
  {
    id: 'sym-pain',
    label: 'Dolor o fractura hoy',
    shortDesc: 'Atención prioritaria en < 2h',
    recommendedTreatmentSlug: 'endodoncia-microscopica',
    recommendedTitle: 'Urgencia Prioritaria 24/7',
    recommendedReason: 'Nuestro especialista de guardia realiza diagnóstico digital inmediato y alivio del dolor el mismo día.',
    duration: 'Atención < 90 min',
    iconName: 'emergency',
    isEmergency: true,
    toothZoneLabel: 'Zona de dolor agudo',
  },
  {
    id: 'sym-prevent',
    label: 'Limpieza o revisión',
    shortDesc: 'Prevención semestral de bajo estrés',
    recommendedTreatmentSlug: 'profilaxis-ultrasonica-airflow',
    recommendedTitle: 'Profilaxis AirFlow® + Escaneo',
    recommendedReason: 'Higiene avanzada con agua tibia y eritritol que elimina manchas y biofilm cuidando encías, carillas e implantes.',
    duration: '40 min',
    iconName: 'heart',
    toothZoneLabel: 'Toda la boca y encías',
  },
  {
    id: 'sym-kids',
    label: 'Consulta para mi hijo/a',
    shortDesc: 'Cuidado cálido sin miedo',
    recommendedTreatmentSlug: 'odontopediatria-calm',
    recommendedTitle: 'Odontopediatría Calm',
    recommendedReason: 'Consulta lúdica con acompañamiento familiar, evaluación de mordida y prevención con sellantes libres de BPA.',
    duration: '35 min',
    iconName: 'baby',
    toothZoneLabel: 'Dentición infantil / mixta',
  },
];

export interface ToothHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  symptomId: string;
}

export const SMILE_ZONES: ToothHotspot[] = [
  { id: 'zone-front', label: 'Incisivos (Estética & Forma)', x: 50, y: 36, symptomId: 'sym-color' },
  { id: 'zone-lateral', label: 'Caninos & Alineación', x: 30, y: 42, symptomId: 'sym-align' },
  { id: 'zone-molar-r', label: 'Molares (Implantes / Endodoncia)', x: 78, y: 54, symptomId: 'sym-missing' },
  { id: 'zone-gum', label: 'Encías & Limpieza', x: 50, y: 74, symptomId: 'sym-prevent' },
];
