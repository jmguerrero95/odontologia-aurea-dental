export type TreatmentCategory =
  | 'estetica'
  | 'implantes'
  | 'ortodoncia'
  | 'endodoncia'
  | 'preventiva'
  | 'pediatria';

export interface Treatment {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: TreatmentCategory;
  categoryLabel: string;
  badgeVariant: 'gold' | 'pine' | 'teal' | 'wa';
  image: string;
  summary: string;
  description: string;
  duration: string;
  durationMinutes: number;
  sessions: string;
  durability: string;
  comfort: string;
  material: string;
  priceFrom: number;
  defaultMonths: number;
  unitLabel: string;
  doctorId: string;
  relatedCaseId: string;
  includes: string[];
  protocol: { step: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const TREATMENT_CATEGORIES: { id: TreatmentCategory | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'estetica', label: 'Estética & Carillas' },
  { id: 'implantes', label: 'Implantología' },
  { id: 'ortodoncia', label: 'Ortodoncia Invisible' },
  { id: 'endodoncia', label: 'Endodoncia' },
  { id: 'preventiva', label: 'Preventiva & ATM' },
  { id: 'pediatria', label: 'Odontopediatría' },
];

export const TREATMENTS: Treatment[] = [
  {
    id: 'tr-dsd',
    slug: 'diseno-de-sonrisa-3d',
    title: 'Diseño de Sonrisa 3D con Carillas E-Max',
    shortTitle: 'Diseño de Sonrisa 3D',
    category: 'estetica',
    categoryLabel: 'Estética DSD',
    badgeVariant: 'gold',
    image: 'images/treat_veneers.jpg',
    summary: 'Carillas ultradelgadas de porcelana E-Max con planificación digital y prueba mock-up en boca antes de iniciar.',
    description:
      'Láminas delgadas de disilicato de litio planificadas según tus rasgos faciales, tono de piel y dinámica labial. Mediante una prueba mock-up en boca revisas la propuesta al espejo antes de aprobar cualquier preparación.',
    duration: '2–3 citas',
    durationMinutes: 60,
    sessions: '2 a 3 sesiones',
    durability: '12 a 15 años*',
    comfort: 'Mínima invasión',
    material: 'Porcelana E-Max',
    priceFrom: 4_800_000,
    defaultMonths: 12,
    unitLabel: 'Arcada (8 carillas)',
    doctorId: 'doc-valentina',
    relatedCaseId: 'case-1',
    includes: [
      'Escaneo intraoral 3D iTero 5D',
      'Fotografía clínica facial y análisis DSD',
      'Prueba mock-up removible en boca',
      'Presupuesto escrito antes de iniciar',
      'Placa protectora nocturna personalizada',
    ],
    protocol: [
      { step: '01', title: 'Escaneo iTero 5D & Fotografía Clínica', detail: 'Mapeo digital de sonrisa, encías y mordida sin pastas de impresión.' },
      { step: '02', title: 'Mock-up 3D en Boca (Prueba Previa)', detail: 'Colocamos una maqueta temporal removible para validar forma, largo y naturalidad al espejo.' },
      { step: '03', title: 'Preparación Conservadora (0.3 mm)', detail: 'Micro-pulido guiado bajo magnificación para preservar el esmalte sano.' },
      { step: '04', title: 'Cementación Adhesiva & Control', detail: 'Fijación adhesiva, ajuste de mordida y pautas de mantenimiento semestral.' },
    ],
    faqs: [
      { q: '¿Desgastan mucho mis dientes naturales?', a: 'No. Trabajamos micro-preparaciones de 0.3 a 0.5 mm o carillas ultradelgadas cuando la posición dental lo permite.' },
      { q: '¿Duele el procedimiento?', a: 'Usamos anestesia computarizada y un enfoque de bajo estrés para hacer las citas lo más cómodas posible.' },
      { q: '¿Cuánto tiempo duran las carillas E-Max?', a: 'Con higiene semestral y uso de placa nocturna cuando está indicada, suelen durar entre 12 y 15 años.' },
    ],
  },
  {
    id: 'tr-implants',
    slug: 'implantes-guiados-3d',
    title: 'Implantes Guiados por Tomografía 3D',
    shortTitle: 'Implantes Guiados 3D',
    category: 'implantes',
    categoryLabel: 'Implantología',
    badgeVariant: 'pine',
    image: 'images/treat_implants.jpg',
    summary: 'Implantes suizos Straumann planificados con tomografía CBCT y guía quirúrgica para mayor precisión.',
    description:
      'Reemplaza una o varias piezas dentales con planificación previa en 3D. La guía quirúrgica nos ayuda a definir ángulo y profundidad exactos antes de la cita, favoreciendo una recuperación más predecible.',
    duration: '1 cirugía',
    durationMinutes: 75,
    sessions: '1 cirugía + corona',
    durability: 'Alta durabilidad*',
    comfort: 'Sedación opcional',
    material: 'Titanio Straumann',
    priceFrom: 3_200_000,
    defaultMonths: 12,
    unitLabel: 'Implante + corona',
    doctorId: 'doc-andres',
    relatedCaseId: 'case-4',
    includes: [
      'Tomografía digital CBCT 3D de baja radiación',
      'Guía quirúrgica impresa en resina biocompatible',
      'Implante con trazabilidad y registro del fabricante',
      'Controles postoperatorios programados',
    ],
    protocol: [
      { step: '01', title: 'Diagnóstico CBCT 3D', detail: 'Evaluamos volumen óseo, senos maxilares y recorrido nervioso antes de operar.' },
      { step: '02', title: 'Cirugía Guiada Conservadora', detail: 'Colocación precisa con menor manipulación de tejidos blandos.' },
      { step: '03', title: 'Oseointegración & Provisional', detail: 'Cuando es viable clínicamente, colocamos provisional estético en zona visible.' },
      { step: '04', title: 'Corona Definitiva en Zirconio', detail: 'Ajuste de mordida y tono integrado con tus dientes vecinos.' },
    ],
    faqs: [
      { q: '¿Qué molestia genera una cirugía de implante?', a: 'Suele ser manejable con anestesia local y medicación postoperatoria; también ofrecemos sedación consciente asistida.' },
      { q: '¿Cuánto tarda la recuperación completa?', a: 'La inflamación leve cede en pocos días. La integración al hueso toma habitualmente entre 8 y 16 semanas según cada caso.' },
    ],
  },
  {
    id: 'tr-aligners',
    slug: 'ortodoncia-invisible',
    title: 'Ortodoncia Invisible con Alineadores 3D',
    shortTitle: 'Ortodoncia Invisible',
    category: 'ortodoncia',
    categoryLabel: 'Ortodoncia',
    badgeVariant: 'teal',
    image: 'images/treat_aligners.jpg',
    summary: 'Alineadores transparentes removibles con simulación digital del movimiento dental etapa por etapa.',
    description:
      'Corrige apiñamiento, mordida cruzada o espacios sin brackets metálicos. Visualiza la secuencia de movimientos en 3D antes de fabricar tu primer juego de férulas.',
    duration: '6–14 meses',
    durationMinutes: 40,
    sessions: 'Controles cada 6 sem.',
    durability: 'Retenedores incluidos',
    comfort: 'Removibles y discretos',
    material: 'Polímero médico',
    priceFrom: 6_400_000,
    defaultMonths: 18,
    unitLabel: 'Tratamiento completo',
    doctorId: 'doc-camila',
    relatedCaseId: 'case-3',
    includes: [
      'Escaneo iTero 5D y proyección digital 3D',
      'Juegos de alineadores según el plan indicado',
      'Controles presenciales o seguimiento para viajeros',
      'Retenedores transparentes al finalizar',
    ],
    protocol: [
      { step: '01', title: 'Escaneo Digital en 3 Minutos', detail: 'Captura óptica cómoda para evaluar tu mordida en pantalla.' },
      { step: '02', title: 'Plan de Movimiento Personalizado', detail: 'Programamos fuerzas progresivas respetando raíces y encías.' },
      { step: '03', title: 'Uso Diario Cómodo', detail: 'Se retiran para comer y cepillarte, facilitando la higiene oral.' },
      { step: '04', title: 'Retención & Control Final', detail: 'Entrega de retenedores para sostener la estabilidad del resultado.' },
    ],
    faqs: [
      { q: '¿Cuántas horas al día debo usarlos?', a: 'Entre 20 y 22 horas al día, retirándolos solo para comer, tomar bebidas calientes y cepillarte.' },
      { q: '¿Sirve si viajo frecuentemente?', a: 'Sí. Podemos coordinar entregas por etapas y revisiones de seguimiento desde el portal.' },
    ],
  },
  {
    id: 'tr-whitening',
    slug: 'aclaramiento-biomimetico',
    title: 'Aclaramiento Dental Biomimético LED',
    shortTitle: 'Aclaramiento Biomimético',
    category: 'estetica',
    categoryLabel: 'Aclaramiento',
    badgeVariant: 'gold',
    image: 'images/treat_whitening.jpg',
    summary: 'Protocolo LED frío combinado con remineralización para aclarar hasta 4 tonos según tu esmalte inicial.',
    description:
      'Ayuda a atenuar manchas de café, té, vino o envejecimiento dental de forma supervisada. Incorporamos barniz de hidroxiapatita para minimizar la sensibilidad durante y después de la cita.',
    duration: '60 min',
    durationMinutes: 60,
    sessions: '1 sesión + control',
    durability: '12 a 24 meses*',
    comfort: 'Protocolo para minimizar la sensibilidad',
    material: 'Gel pH neutro + LED',
    priceFrom: 690_000,
    defaultMonths: 3,
    unitLabel: 'Sesión clínica completa',
    doctorId: 'doc-valentina',
    relatedCaseId: 'case-2',
    includes: [
      'Valoración de tono inicial y revisión de esmalte',
      'Protección gingival y activación LED fría',
      'Aplicación remineralizante de hidroxiapatita',
      'Guía de cuidados para las primeras 48 horas',
    ],
    protocol: [
      { step: '01', title: 'Evaluación & Registro de Tono', detail: 'Descartamos caries, fisuras o zonas de sensibilidad previa antes de iniciar.' },
      { step: '02', title: 'Aislamiento Gingival', detail: 'Barrera protectora fotopolimerizable alrededor de tus encías.' },
      { step: '03', title: '3 Ciclos LED Frío', detail: 'Activación progresiva en intervalos de 15 minutos con monitoreo.' },
      { step: '04', title: 'Sellado Remineralizante', detail: 'Aplicación final para proteger el esmalte y minimizar la sensibilidad.' },
    ],
    faqs: [
      { q: '¿Cuántos tonos puedo aclarar?', a: 'Dependiendo del tono inicial y la respuesta biológica de cada esmalte, suele aclararse entre 2 y 4 tonos.' },
      { q: '¿Daña el esmalte dental?', a: 'Bajo supervisión odontológica y con geles de pH neutro remineralizados no desgasta el esmalte.' },
    ],
  },
  {
    id: 'tr-endo',
    slug: 'endodoncia-microscopica',
    title: 'Endodoncia con Magnificación Microscópica',
    shortTitle: 'Endodoncia Microscópica',
    category: 'endodoncia',
    categoryLabel: 'Endodoncia',
    badgeVariant: 'pine',
    image: 'images/treat_endo.jpg',
    summary: 'Tratamiento de conducto asistido por microscopía y anestesia computarizada con enfoque de bajo estrés.',
    description:
      'Preservamos piezas dentales comprometidas mediante magnificación óptica, instrumentación rotatoria ultrasónica y desinfección cuidadosa del sistema de conductos.',
    duration: '1 sesión',
    durationMinutes: 70,
    sessions: '1 cita (complejos: 2)',
    durability: 'Preserva tu diente',
    comfort: 'Anestesia computarizada y enfoque de bajo estrés',
    material: 'Sellado biocerámico',
    priceFrom: 780_000,
    defaultMonths: 6,
    unitLabel: 'Por pieza dental',
    doctorId: 'doc-santiago',
    relatedCaseId: 'case-4',
    includes: [
      'Radiografía digital periapical de control',
      'Aislamiento absoluto con dique de goma',
      'Magnificación óptica Carl Zeiss',
      'Anestesia computarizada de aplicación lenta',
    ],
    protocol: [
      { step: '01', title: 'Anestesia Computarizada', detail: 'Aplicación lenta y regulada para mayor confort desde el inicio.' },
      { step: '02', title: 'Localización con Magnificación', detail: 'Visualización de conductos finos o curvos difíciles de ver a simple vista.' },
      { step: '03', title: 'Limpieza & Desinfección', detail: 'Instrumentación rotatoria e irrigación ultrasónica controlada.' },
      { step: '04', title: 'Sellado Biocerámico 3D', detail: 'Obturación hermética para reducir el riesgo de filtración futura.' },
    ],
    faqs: [
      { q: '¿Es normal sentir sensibilidad después?', a: 'Puede presentarse una molestia leve durante 24 a 72 horas al masticar; te indicamos el manejo analgésico adecuado.' },
    ],
  },
  {
    id: 'tr-kids',
    slug: 'odontopediatria-calm',
    title: 'Odontopediatría & Prevención Infantil',
    shortTitle: 'Odontopediatría',
    category: 'pediatria',
    categoryLabel: 'Odontopediatría',
    badgeVariant: 'wa',
    image: 'images/treat_kids.jpg',
    summary: 'Atención cercana y gradual para niños y adolescentes, con protocolos completos de bioseguridad y prevención.',
    description:
      'Acompañamos el crecimiento dental desde los primeros años con lenguaje claro, presencia de padres en el consultorio, sellantes y educación de higiene en casa.',
    duration: '35 min',
    durationMinutes: 35,
    sessions: 'Control cada 6 meses',
    durability: 'Prevención continua',
    comfort: 'Acompañamiento familiar',
    material: 'Flúor y sellantes libres de BPA',
    priceFrom: 160_000,
    defaultMonths: 3,
    unitLabel: 'Consulta + profilaxis',
    doctorId: 'doc-camila',
    relatedCaseId: 'case-3',
    includes: [
      'Evaluación de crecimiento maxilar y erupción',
      'Profilaxis suave adaptada a la edad',
      'Aplicación de flúor barniz remineralizante',
      'Orientación práctica de cepillado para padres',
    ],
    protocol: [
      { step: '01', title: 'Adaptación Gradual', detail: 'El niño conoce el consultorio y el instrumental antes de iniciar.' },
      { step: '02', title: 'Revisión Preventiva', detail: 'Detección temprana de caries, frenillos o hábitos de mordida.' },
      { step: '03', title: 'Limpieza & Protección', detail: 'Profilaxis y sellantes cuando estén clínicamente indicados.' },
      { step: '04', title: 'Plan en Casa con Padres', detail: 'Recomendaciones según edad, cepillado y alimentación.' },
    ],
    faqs: [
      { q: '¿A qué edad se recomienda la primera cita?', a: 'Cuando erupciona el primer diente temporal o antes del primer año de vida.' },
    ],
  },
  {
    id: 'tr-prevent',
    slug: 'profilaxis-ultrasonica-airflow',
    title: 'Profilaxis Ultrasónica AirFlow',
    shortTitle: 'Profilaxis AirFlow',
    category: 'preventiva',
    categoryLabel: 'Preventiva',
    badgeVariant: 'teal',
    image: 'images/treat_prevent.jpg',
    summary: 'Higiene clínica con agua tibia y eritritol que remueve biofilm y manchas superficiales con suavidad.',
    description:
      'Diseñada para hacer más agradable la limpieza semestral. Trabaja con agua templada alrededor de dientes naturales, carillas, implantes y ortodoncia.',
    duration: '40 min',
    durationMinutes: 40,
    sessions: 'Recomendado cada 6 meses',
    durability: 'Control gingival',
    comfort: 'Agua tibia · enfoque de confort',
    material: 'Eritritol fino EMS',
    priceFrom: 195_000,
    defaultMonths: 3,
    unitLabel: 'Sesión completa',
    doctorId: 'doc-santiago',
    relatedCaseId: 'case-2',
    includes: [
      'Revelado visual de biofilm bacteriano',
      'Limpieza con agua tibia EMS AirFlow',
      'Pulido protector de baja abrasión',
      'Chequeo de encías y restauraciones',
    ],
    protocol: [
      { step: '01', title: 'Revelado de Placa', detail: 'Mostramos las zonas donde conviene reforzar el cepillado diario.' },
      { step: '02', title: 'Chorro Tibio AirFlow', detail: 'Micro-polvo ultrafino para manchas de café, té y vino.' },
      { step: '03', title: 'Ultrasonido Selectivo', detail: 'Retiro de cálculo únicamente en las zonas necesarias.' },
      { step: '04', title: 'Revisión Final', detail: 'Control de bordes de resinas, coronas, implantes o carillas.' },
    ],
    faqs: [
      { q: '¿Es segura si tengo carillas o implantes?', a: 'Sí, está indicada precisamente para cuidar porcelanas, titanio y encías sensibles sin rayar las superficies.' },
    ],
  },
  {
    id: 'tr-laser',
    slug: 'armonizacion-atm-placa-3d',
    title: 'Manejo de ATM, Bruxismo & Placa 3D',
    shortTitle: 'ATM & Placa 3D',
    category: 'preventiva',
    categoryLabel: 'ATM & Bruxismo',
    badgeVariant: 'gold',
    image: 'images/treat_laser.jpg',
    summary: 'Evaluación digital de mordida, férula impresa en 3D y terapia complementaria para sobrecarga muscular.',
    description:
      'Si despiertas con tensión mandibular, cefaleas o desgaste dental, evaluamos la causa funcional combinando escaneo oclusal, férula de ajuste preciso y manejo conservador.',
    duration: '2 citas',
    durationMinutes: 45,
    sessions: '2 citas + control',
    durability: 'Protección nocturna',
    comfort: 'Enfoque funcional',
    material: 'Resina bio-rígida 3D',
    priceFrom: 980_000,
    defaultMonths: 6,
    unitLabel: 'Diagnóstico + placa 3D',
    doctorId: 'doc-andres',
    relatedCaseId: 'case-1',
    includes: [
      'Análisis digital de contactos oclusales',
      'Férula miorelajante impresa en 3D',
      'Sesiones de terapia complementaria ATM',
      'Ajuste y calibración de mordida',
    ],
    protocol: [
      { step: '01', title: 'Mapa Oclusal Digital', detail: 'Identificamos puntos de sobrecarga nocturna.' },
      { step: '02', title: 'Impresión 3D Exacta', detail: 'Placa cómoda de ajuste calibrado.' },
      { step: '03', title: 'Seguimiento Muscular', detail: 'Pautas y terapia para disminuir la tensión en maseteros.' },
      { step: '04', title: 'Control a los 30 días', detail: 'Ajuste fino según tu adaptación nocturna.' },
    ],
    faqs: [
      { q: '¿Protege mis carillas o coronas?', a: 'Sí, suele ser indispensable en pacientes con bruxismo para prolongar la vida útil de cualquier restauración.' },
    ],
  },
];
