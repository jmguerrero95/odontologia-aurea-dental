/**
 * Archivo central de Marca Blanca (White-Label).
 * Cambia estos valores para adaptar toda la web a cualquier clínica real
 * sin tocar componentes ni páginas.
 */
export const BRAND = {
  name: 'Aurea Dental',
  legalName: 'Aurea Dental S.A.S.',
  tagline: 'Odontología & Estética Clínica',
  description:
    'Clínica odontológica boutique enfocada en odontología restauradora, estética conservadora y diagnóstico digital con atención cercana.',
  domain: 'aureadental.co',
  email: 'citas@aureadental.co',
  phoneDisplay: '+57 310 482 9100',
  phoneHref: '+573104829100',
  emergencyDisplay: '+57 310 482 9111',
  emergencyHref: '+573104829111',
  whatsappNumber: '573104829100',
  whatsappEmergency: '573104829111',
  addressShort: 'Calle 93B # 14-48 · Piso 4',
  addressFull: 'Calle 93B # 14-48, Edificio Aurea, Piso 4 · Zona Chicó, Bogotá',
  zone: 'Zona Chicó, Bogotá',
  parking: 'Parqueadero para pacientes · Sótano -2',
  accessibility: 'Ascensor amplio y acceso PMR',
  hoursWeek: 'Lun–Vie 7:30 a. m. – 7:00 p. m.',
  hoursSat: 'Sáb 8:00 a. m. – 3:00 p. m.',
  hoursRegularSummary: 'Lun–Vie 7:30 a. m. – 7:00 p. m. · Sáb 8:00 a. m. – 3:00 p. m.',
  hoursEmergency: 'Guardia de urgencias fuera de horario, noches, domingos y festivos.',
  healthLicense: 'Registro de prestador ilustrativo · Referencia Res. 3100 de 2019 (Demo)',
  complianceLabel: 'Estándar Res. 3100 (Demo)',
  rating: '4.8',
  reviewCount: 164,
  ratingNote: 'Dato ilustrativo de demostración',
  yearsTrajectory: '+8 años',
  coordinates: {
    lat: 4.6775,
    lng: -74.0512,
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4.6775,-74.0512',
  wazeUrl: 'https://waze.com/ul?ll=4.6775,-74.0512&navigate=yes',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-74.0575%2C4.6730%2C-74.0450%2C4.6820&layer=mapnik&marker=4.6775%2C-74.0512',
  partners: [
    'iTero 5D',
    'Straumann',
    'Invisalign',
    'Carl Zeiss',
    'SURA Salud',
    'Colsanitas',
    'Allianz',
  ],
  insurances: [
    { id: 'plan-plus', name: 'Aurea Care Club · Estética Plus', shortName: 'Estética Plus', discount: 20, kind: 'plan' as const },
    { id: 'plan-family', name: 'Aurea Care Club · Familia VIP', shortName: 'Familia VIP', discount: 15, kind: 'plan' as const },
    { id: 'plan-essential', name: 'Aurea Care Club · Essential', shortName: 'Essential', discount: 10, kind: 'plan' as const },
    { id: 'ins-sura', name: 'SURA Salud', shortName: 'SURA Salud', discount: 15, kind: 'convenio' as const },
    { id: 'ins-colsanitas', name: 'Colsanitas', shortName: 'Colsanitas', discount: 12, kind: 'convenio' as const },
    { id: 'ins-allianz', name: 'Allianz', shortName: 'Allianz', discount: 12, kind: 'convenio' as const },
    { id: 'ins-bolivar', name: 'Seguros Bolívar', shortName: 'Seguros Bolívar', discount: 10, kind: 'convenio' as const },
  ],
  paymentMethods: [
    'Visa / Mastercard',
    'PSE',
    'Addi',
    'Sistecrédito',
    'Transferencia bancaria',
  ],
  currency: 'COP',
  currencyLocale: 'es-CO',
  footerCredit: '© 2026 Aurea Dental · Demo de portafolio diseñada por CreativStudio',
} as const;

export const assetUrl = (relativePath: string): string => {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
};
