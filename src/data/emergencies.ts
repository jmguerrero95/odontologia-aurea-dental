export interface EmergencyType {
  id: string;
  title: string;
  eta: string;
  severity: 'alta' | 'critica' | 'media';
  shortDesc: string;
  firstAid: string[];
  recommendedAction: string;
}

export const EMERGENCY_TYPES: EmergencyType[] = [
  {
    id: 'em-pain',
    title: 'Dolor Agudo / Pulsátil',
    eta: 'Atención < 60 min',
    severity: 'alta',
    shortDesc: 'Anestesia digital inmediata y diagnóstico con radiografía para alivio el mismo día.',
    firstAid: [
      'Enjuaga suavemente con agua tibia y sal (media cucharadita en un vaso).',
      'Usa hilo dental con cuidado para descartar restos de alimento atrapados.',
      'Aplica compresa fría en la mejilla por intervalos de 10 minutos.',
      'NO coloques aspirina ni clavo directamente sobre la encía o diente.',
    ],
    recommendedAction: 'Solicitar triaje inmediato por línea 24/7 o cita de urgencia.',
  },
  {
    id: 'em-fracture',
    title: 'Diente Fracturado o Avulsión',
    eta: 'Prioridad Máxima',
    severity: 'critica',
    shortDesc: 'Guarda el fragmento o pieza dental en leche fría y ven de inmediato.',
    firstAid: [
      'Si se salió el diente completo, tómalo SOLO por la corona (parte blanca), nunca por la raíz.',
      'No lo frotes ni uses jabón. Enjuaga brevemente con suero o agua fría.',
      'Coloca el diente o fragmento en un recipiente con leche fría o suero fisiológico.',
      'Acude en los primeros 60 minutos para aumentar al máximo la probabilidad de reimplantación.',
    ],
    recommendedAction: 'Llamar ahora mismo a guardia 24/7 mientras vienes en camino.',
  },
  {
    id: 'em-swelling',
    title: 'Inflamación / Absceso',
    eta: 'Atención < 90 min',
    severity: 'alta',
    shortDesc: 'Control seguro de infección, drenaje guiado y terapia analgésica personalizada.',
    firstAid: [
      'Mantén la cabeza ligeramente elevada al descansar.',
      'Aplica frío externo suave para controlar la hinchazón facial.',
      'NO intentes presionar, drenar ni pinchar la encía inflamada.',
      'Si presentas fiebre alta o dificultad para tragar/respirar, acude a urgencias hospitalarias.',
    ],
    recommendedAction: 'Evaluación prioritaria hoy para detener la infección con antibiótico indicado.',
  },
  {
    id: 'em-crown',
    title: 'Corona, Carilla o Bracket Suelto',
    eta: 'Mismo día',
    severity: 'media',
    shortDesc: 'Re-cementación adhesiva o protección temporal para cuidar la pieza preparada.',
    firstAid: [
      'Guarda la corona o carilla limpia dentro de una cajita rígida con servilleta seca.',
      'Evita masticar alimentos duros, pegajosos o muy calientes de ese lado.',
      'Si un alambre de ortodoncia molesta, protégelo con cera ortodóntica.',
      'NO uses pegantes caseros ni adhesivos industriales sobre el diente.',
    ],
    recommendedAction: 'Agendar hueco prioritario del día para re-cementación segura.',
  },
];
