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
  { id: 'preventiva', label: 'Preventiva & Láser' },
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
    summary: 'Carillas ultradelgadas de porcelana E-Max con prueba digital y mock-up real en boca antes de iniciar.',
    description:
      'Láminas ultradelgadas de disilicato de litio diseñadas digitalmente según tus rasgos faciales, tono de piel y dinámica labial. Con nuestro protocolo mock-up en boca pruebas tu futura sonrisa al espejo antes de aprobar cualquier preparación.',
    duration: '2–3 citas',
    durationMinutes: 60,
    sessions: '2 a 3 sesiones',
    durability: '12 a 15 años',
    comfort: 'Mínima invasión',
    material: 'Porcelana E-Max',
    priceFrom: 4_800_000,
    defaultMonths: 12,
    unitLabel: 'Arcada (8 carillas)',
    doctorId: 'doc-valentina',
    relatedCaseId: 'case-1',
    includes: [
      'Escaneo intraoral 3D iTero Element 5D',
      'Fotografía de estudio facial + análisis DSD',
      'Prueba mock-up removible en vivo en boca',
      'Presupuesto escrito cerrado sin costos ocultos',
      'Placa protectora nocturna personalizada',
    ],
    protocol: [
      { step: '01', title: 'Escaneo iTero 5D & Fotografía de Estudio', detail: 'Mapeo digital de sonrisa, encías y mordida sin pastas incómodas ni moldes tradicionales.' },
      { step: '02', title: 'Mock-up 3D en Boca (Prueba Real)', detail: 'Colocamos una maqueta temporal removible para que apruebes forma, largo y naturalidad al espejo.' },
      { step: '03', title: 'Preparación Conservadora (0.3 mm)', detail: 'Micro-pulido guiado bajo magnificación Zeiss preservando al máximo tu esmalte natural.' },
      { step: '04', title: 'Cementación Adhesiva & Control', detail: 'Fijación con resina fotopolimerizable, ajuste oclusal fino y entrega de garantía escrita 5 años.' },
    ],
    faqs: [
      { q: '¿Desgastan mucho mis dientes naturales?', a: 'No. Trabajamos micro-preparaciones de 0.3 a 0.5 mm o carillas tipo lente de contacto sin desgaste cuando la posición dental lo permite.' },
      { q: '¿Duele el procedimiento?', a: 'Se realiza con anestesia digital computarizada The Wand, prácticamente imperceptible desde el primer segundo.' },
      { q: '¿Cuánto duran las carillas E-Max?', a: 'Con higiene semestral AirFlow y placa protectora nocturna, entre 12 y 15 años sin cambiar de color.' },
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
    summary: 'Titanio suizo Straumann® con guía quirúrgica impresa por tomografía CBCT para máxima precisión.',
    description:
      'Reemplaza una o varias piezas dentales con máxima seguridad biológica. Planificamos la posición exacta del implante en 3D antes de entrar a suite, reduciendo tiempos de cirugía, inflamación y recuperación.',
    duration: '1 cirugía',
    durationMinutes: 75,
    sessions: '1 cirugía + corona',
    durability: 'De por vida (cuidado)',
    comfort: 'Sedación opcional',
    material: 'Titanio Straumann®',
    priceFrom: 3_200_000,
    defaultMonths: 12,
    unitLabel: 'Implante + corona',
    doctorId: 'doc-andres',
    relatedCaseId: 'case-4',
    includes: [
      'Tomografía digital CBCT 3D de baja radiación',
      'Guía quirúrgica impresa en resina biocompatible',
      'Implante suizo certificado con pasaporte internacional',
      'Seguimiento postoperatorio prioritario 24/7',
    ],
    protocol: [
      { step: '01', title: 'Diagnóstico CBCT 3D', detail: 'Evaluamos densidad ósea, senos maxilares y recorrido nervioso al detalle milimétrico.' },
      { step: '02', title: 'Cirugía Guiada Mínimamente Invasiva', detail: 'Colocación del implante en menos de 40 minutos, en muchos casos sin necesidad de bisturí ni puntos.' },
      { step: '03', title: 'Oseointegración & Provisional', detail: 'Provisional estético inmediato en zona visible mientras el implante se integra al hueso.' },
      { step: '04', title: 'Corona Definitiva en Zirconio', detail: 'Fresado CAD/CAM con tono exacto a tus dientes adyacentes.' },
    ],
    faqs: [
      { q: '¿Es dolorosa la cirugía de implante?', a: 'La mayoría de pacientes reporta menos molestia que una extracción simple. Además ofrecemos sedación consciente asistida.' },
      { q: '¿Qué garantía tiene el implante?', a: 'Los implantes Straumann® cuentan con garantía internacional del fabricante y control anual en Aurea Dental.' },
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
    summary: 'Alineadores transparentes removibles con simulación digital del movimiento semana a semana.',
    description:
      'Corrige apiñamiento, mordida cruzada o espacios sin brackets metálicos ni urgencias por alambres sueltos. Observa el resultado proyectado en video 3D antes de fabricar tu primer juego de alineadores.',
    duration: '6–14 meses',
    durationMinutes: 40,
    sessions: 'Controles cada 6 sem.',
    durability: 'Retenedores incluidos',
    comfort: '100% discreta',
    material: 'Polímero SmartTrack®',
    priceFrom: 6_400_000,
    defaultMonths: 18,
    unitLabel: 'Tratamiento completo',
    doctorId: 'doc-camila',
    relatedCaseId: 'case-3',
    includes: [
      'Escaneo iTero 5D + simulación ClinCheck® en vivo',
      'Todos los alineadores del plan + refinamientos',
      'Controles presenciales o remotos para viajeros',
      'Juego de retenedores finales Vivera® + aclaramiento',
    ],
    protocol: [
      { step: '01', title: 'Escaneo Digital en 3 Minutos', detail: 'Sin pastas pegajosas: obtienes una vista inmediata de cómo quedarán tus dientes.' },
      { step: '02', title: 'Plan de Movimiento Personalizado', detail: 'Definimos fuerza controlada diente por diente para cuidar tus raíces y encías.' },
      { step: '03', title: 'Uso Diario Cómodo', detail: 'Se retiran para comer y cepillarte, facilitando una higiene perfecta durante todo el proceso.' },
      { step: '04', title: 'Retención & Luminosidad', detail: 'Finalizamos con retenedores transparentes y aclaramiento de cortesía.' },
    ],
    faqs: [
      { q: '¿Cuántas horas al día debo usarlos?', a: 'Entre 20 y 22 horas al día, retirándolos solo para comer, tomar bebidas calientes y cepillarte.' },
      { q: '¿Sirve si viajo mucho o vivo fuera?', a: 'Sí. Entregamos múltiples etapas y hacemos seguimiento fotográfico desde el Portal del Paciente.' },
    ],
  },
  {
    id: 'tr-whitening',
    slug: 'aclaramiento-biomimetico',
    title: 'Aclaramiento Dental Biomimético LED',
    shortTitle: 'Aclaramiento Biomimético',
    category: 'estetica',
    categoryLabel: 'Blanqueamiento',
    badgeVariant: 'gold',
    image: 'images/treat_whitening.jpg',
    summary: 'Protocolo LED frío combinado + remineralización de esmalte para bajar hasta 4 tonos sin sensibilidad.',
    description:
      'Aclara manchas de café, té, vino o paso del tiempo de forma segura y controlada. Integramos barniz desensibilizante de hidroxiapatita para proteger tu esmalte y evitar las punzadas típicas.',
    duration: '60 min',
    durationMinutes: 60,
    sessions: '1 sesión + refuerzo',
    durability: '18 a 24 meses',
    comfort: 'Cero sensibilidad',
    material: 'Gel pH neutro + LED',
    priceFrom: 690_000,
    defaultMonths: 3,
    unitLabel: 'Sesión clínica completa',
    doctorId: 'doc-valentina',
    relatedCaseId: 'case-2',
    includes: [
      'Limpieza superficial previa y registro de tono Vita',
      'Protección gingival de precisión y LED frío',
      'Baño remineralizante de hidroxiapatita',
      'Guía de cuidados nutricionales 48 horas',
    ],
    protocol: [
      { step: '01', title: 'Evaluación & Foto de Tono', detail: 'Medimos tu tono inicial y descartamos fisuras o caries antes de activar el gel.' },
      { step: '02', title: 'Aislamiento Gingival', detail: 'Barrera fotopolimerizable que protege tus encías con precisión absoluta.' },
      { step: '03', title: '3 Ciclos LED Frío', detail: 'Activación suave en intervalos de 15 minutos con monitoreo de confort.' },
      { step: '04', title: 'Sellado Remineralizante', detail: 'Cierre de túbulos dentinarios para reducir la sensibilidad al mínimo.' },
    ],
    faqs: [
      { q: '¿Daña el esmalte dental?', a: 'En absoluto. Utilizamos agentes de pH neutro avalados clínicamente y siempre remineralizamos al finalizar.' },
      { q: '¿Puedo tomar café después?', a: 'Recomendamos dieta blanca las primeras 48 horas para estabilizar el nuevo tono.' },
    ],
  },
  {
    id: 'tr-endo',
    slug: 'endodoncia-microscopica',
    title: 'Endodoncia Microscópica Sin Dolor',
    shortTitle: 'Endodoncia Microscópica',
    category: 'endodoncia',
    categoryLabel: 'Endodoncia',
    badgeVariant: 'pine',
    image: 'images/treat_endo.jpg',
    summary: 'Tratamiento de conducto con microscopio Zeiss 25x y anestesia digital computarizada The Wand.',
    description:
      'Salvamos dientes naturales comprometidos con altísima tasa de éxito gracias a magnificación óptica Zeiss, instrumentación rotatoria ultrasónica y desinfección activada por láser.',
    duration: '1 sesión',
    durationMinutes: 70,
    sessions: '1 cita (casos complejos 2)',
    durability: 'Preserva tu diente',
    comfort: 'Totalmente indolora',
    material: 'Sellado biocerámico',
    priceFrom: 780_000,
    defaultMonths: 6,
    unitLabel: 'Por pieza dental',
    doctorId: 'doc-santiago',
    relatedCaseId: 'case-4',
    includes: [
      'Radiografía digital periapical de control',
      'Aislamiento absoluto con dique de goma',
      'Microscopía óptica Carl Zeiss hasta 25x',
      'Anestesia digital sin jeringa tradicional',
    ],
    protocol: [
      { step: '01', title: 'Anestesia Digital The Wand', detail: 'Aplicación lenta y controlada que elimina la molestia de la punción.' },
      { step: '02', title: 'Localización Microscópica', detail: 'Identificamos conductos ocultos o curvos que a simple vista pasan desapercibidos.' },
      { step: '03', title: 'Desinfección Activada', detail: 'Limpieza ultrasónica profunda libre de bacterias.' },
      { step: '04', title: 'Sellado Biocerámico 3D', detail: 'Obturación hermética para evitar filtraciones futuras.' },
    ],
    faqs: [
      { q: '¿Es cierto que la endodoncia duele?', a: 'El dolor viene de la infección previa. Con anestesia digital y microscopía, el procedimiento es tranquilo y suele terminar en una sola visita.' },
    ],
  },
  {
    id: 'tr-kids',
    slug: 'odontopediatria-calm',
    title: 'Odontopediatría Calm (Niños & Teens)',
    shortTitle: 'Odontopediatría Calm',
    category: 'pediatria',
    categoryLabel: 'Odontopediatría',
    badgeVariant: 'wa',
    image: 'images/treat_kids.jpg',
    summary: 'Ambiente cálido, lúdico y libre de miedo para niños y adolescentes con prevención integral.',
    description:
      'Construimos hábitos de salud bucal positivos desde la infancia. Consultas con lenguaje amable, pantalla en techo, acompañamiento de padres y técnicas preventivas sin trauma.',
    duration: '35 min',
    durationMinutes: 35,
    sessions: 'Control cada 6 meses',
    durability: 'Prevención continua',
    comfort: 'Acompañamiento familiar',
    material: 'Flúor & sellantes BPA-free',
    priceFrom: 160_000,
    defaultMonths: 3,
    unitLabel: 'Consulta + profilaxis',
    doctorId: 'doc-camila',
    relatedCaseId: 'case-3',
    includes: [
      'Valoración de crecimiento maxilar y erupción dental',
      'Profilaxis suave con sabor a elección',
      'Aplicación de flúor barniz remineralizante',
      'Guía lúdica de cepillado para casa',
    ],
    protocol: [
      { step: '01', title: 'Adaptación Amable', detail: 'El niño conoce el sillón y los instrumentos como un juego antes de iniciar.' },
      { step: '02', title: 'Revisión Preventiva', detail: 'Detección temprana de caries, frenillos o hábitos de mordida.' },
      { step: '03', title: 'Limpieza & Protección', detail: 'Profilaxis ultrasuave y sellantes en molares permanentes.' },
      { step: '04', title: 'Plan de Casa con Padres', detail: 'Recomendaciones prácticas según edad y tipo de alimentación.' },
    ],
    faqs: [
      { q: '¿A qué edad debe ser la primera visita?', a: 'Al salir el primer diente o antes del primer año de vida para prevenir caries tempranas.' },
    ],
  },
  {
    id: 'tr-prevent',
    slug: 'profilaxis-ultrasonica-airflow',
    title: 'Profilaxis Ultrasónica AirFlow® Spa',
    shortTitle: 'Profilaxis AirFlow®',
    category: 'preventiva',
    categoryLabel: 'Preventiva',
    badgeVariant: 'teal',
    image: 'images/treat_prevent.jpg',
    summary: 'Higiene clínica avanzada con agua tibia y eritritol que remueve biofilm y manchas sin raspar.',
    description:
      'Olvídate del frío incómodo y la sensación de raspado. AirFlow® limpia suavemente alrededor de dientes naturales, carillas, implantes y brackets con agua templada a 38°C.',
    duration: '40 min',
    durationMinutes: 40,
    sessions: 'Recomendado cada 6 meses',
    durability: 'Encías sanas',
    comfort: 'Agua tibia · 0 dolor',
    material: 'Eritritol suizo EMS®',
    priceFrom: 195_000,
    defaultMonths: 3,
    unitLabel: 'Sesión completa',
    doctorId: 'doc-santiago',
    relatedCaseId: 'case-2',
    includes: [
      'Revelado visual de biofilm bacteriano',
      'Limpieza con agua tibia EMS AirFlow®',
      'Pulido protector sin abrasivos agresivos',
      'Chequeo digital de encías y caries ocultas',
    ],
    protocol: [
      { step: '01', title: 'Revelado de Placa', detail: 'Mostramos en pantalla las zonas exactas donde necesitas reforzar el cepillado.' },
      { step: '02', title: 'Chorro Tibio AirFlow®', detail: 'Micro-polvo ultrafino que elimina pigmentos de café, té y vino.' },
      { step: '03', title: 'Ultrasonido Selectivo', detail: 'Retiro suave de cálculo solo donde realmente existe.' },
      { step: '04', title: 'Revisión Preventiva Final', detail: 'Control de bordes de resinas, coronas o carillas.' },
    ],
    faqs: [
      { q: '¿Es segura si tengo carillas o implantes?', a: 'Sí, es el método más recomendado del mundo precisamente porque no raya la porcelana ni el titanio.' },
    ],
  },
  {
    id: 'tr-laser',
    slug: 'armonizacion-atm-placa-3d',
    title: 'Armonización ATM, Bruxismo & Placa 3D',
    shortTitle: 'ATM & Placa 3D',
    category: 'preventiva',
    categoryLabel: 'Láser & Bruxismo',
    badgeVariant: 'gold',
    image: 'images/treat_laser.jpg',
    summary: 'Diagnóstico digital de mordida, férula impresa 3D y bioestimulación láser para aliviar tensión.',
    description:
      'Si despiertas con dolor de mandíbula, cefaleas o desgaste en los dientes, tratamos la causa funcional combinando escaneo oclusal, férula michigan de ajuste exacto y láser terapéutico.',
    duration: '2 citas',
    durationMinutes: 45,
    sessions: '2 citas + control',
    durability: 'Protección 24/7',
    comfort: 'Alivio rápido',
    material: 'Resina bio-rígida 3D',
    priceFrom: 980_000,
    defaultMonths: 6,
    unitLabel: 'Diagnóstico + placa 3D',
    doctorId: 'doc-andres',
    relatedCaseId: 'case-1',
    includes: [
      'Análisis digital de contactos oclusales',
      'Férula miorelajante impresa en 3D',
      '2 sesiones de bioestimulación láser ATM',
      'Ajuste y calibración de mordida',
    ],
    protocol: [
      { step: '01', title: 'Mapa Oclusal Digital', detail: 'Detectamos los puntos de sobrecarga nocturna con precisión.' },
      { step: '02', title: 'Impresión 3D Exacta', detail: 'Placa ultracómoda que encaja sin apretar en exceso.' },
      { step: '03', title: 'Terapia Láser Muscular', detail: 'Reduce inflamación y tensión en maseteros en minutos.' },
      { step: '04', title: 'Control a los 30 días', detail: 'Verificación de descanso y desgaste cero.' },
    ],
    faqs: [
      { q: '¿Protege mis carillas o coronas?', a: 'Sí, es indispensable si aprietas los dientes para multiplicar la vida útil de cualquier rehabilitación estética.' },
    ],
  },
];
