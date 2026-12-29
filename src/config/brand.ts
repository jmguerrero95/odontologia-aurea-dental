/**
 * Archivo central de Marca Blanca (White-Label).
 * Cambia estos valores para adaptar toda la web a cualquier clínica real
 * sin tocar componentes ni páginas.
 */
export const BRAND = {
  name: 'Aurea Dental',
  legalName: 'Aurea Dental S.A.S.',
  tagline: 'Clínica & Diseño 3D',
  description:
    'Odontología de precisión arquitectónica, estética digital 3D y protocolos libres de estrés. Diseñamos sonrisas naturales que perduran.',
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
  zone: 'Zona Chicó',
  parking: 'Valet parking gratuito · Sótano -2',
  accessibility: 'Ascensor amplio con acceso camilla / PMR',
  hoursWeek: 'Lun–Vie 7:30am–7:00pm',
  hoursSat: 'Sáb 8:00am–3:00pm',
  hoursEmergency: 'Urgencias 24/7 con especialista de guardia',
  healthLicense: 'Registro Prestador #11001-24891 · Secretaría Distrital de Salud',
  isoBadge: 'ISO 9001:2015',
  rating: 4.9,
  reviewCount: 842,
  patientsCount: '+12.400',
  coordinates: {
    lat: 4.6775,
    lng: -74.0512,
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=4.6775,-74.0512',
  wazeUrl: 'https://waze.com/ul?ll=4.6775,-74.0512&navigate=yes',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-74.0575%2C4.6730%2C-74.0450%2C4.6820&layer=mapnik&marker=4.6775%2C-74.0512',
  partners: [
    'iTero Element 5D',
    'Straumann® Swiss',
    'Invisalign® Diamond',
    'Zeiss Microscopía',
    'SURA Salud',
    'Colsanitas',
    'Allianz',
  ],
  insurances: [
    { name: 'SURA Salud', discount: 15 },
    { name: 'Colsanitas', discount: 12 },
    { name: 'Allianz', discount: 12 },
    { name: 'Seguros Bolívar', discount: 10 },
    { name: 'Aurea Care Club', discount: 15 },
  ],
  paymentMethods: [
    'Visa / Mastercard',
    'PSE',
    'Addi (0% interés)',
    'Sistecrédito',
    'Transferencia bancaria',
  ],
  currency: 'COP',
  currencyLocale: 'es-CO',
  portfolioNote: 'Plantilla Marca Blanca de Portafolio · 100% Estática (Sin VPS)',
} as const;

export const assetUrl = (relativePath: string): string => {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
};
