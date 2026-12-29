export interface MembershipPlan {
  id: string;
  tier: string;
  name: string;
  monthlyPrice: number;
  annualDiscountPercent: number;
  badge?: string;
  featured?: boolean;
  subtitle: string;
  discountPercent: number;
  features: string[];
  cta: string;
}

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'plan-essential',
    tier: 'Individual',
    name: 'Preventivo Essential',
    monthlyPrice: 89_000,
    annualDiscountPercent: 15,
    subtitle: 'Orientado a controles semestrales y prevención continua durante todo el año.',
    discountPercent: 10,
    features: [
      '2 profilaxis AirFlow con agua tibia al año',
      '1 escaneo intraoral iTero 5D anual de control',
      'Radiografías periapicales de control',
      '10% dto. en estética, implantes y ortodoncia',
      'Prioridad en agenda de urgencias',
    ],
    cta: 'Elegir Essential',
  },
  {
    id: 'plan-plus',
    tier: 'Más elegido',
    name: 'Estética Plus',
    monthlyPrice: 149_000,
    annualDiscountPercent: 18,
    badge: 'POPULAR',
    featured: true,
    subtitle: 'Para pacientes que combinan prevención periódica con cuidado estético y control digital.',
    discountPercent: 20,
    features: [
      '3 profilaxis AirFlow y pulido al año',
      '1 sesión de aclaramiento LED al año',
      'Análisis DSD y registro fotográfico de control',
      '20% dto. en carillas E-Max e implantes CBCT',
      'Prioridad en guardia de urgencias',
      'Placa protectora nocturna en el primer año',
    ],
    cta: 'Simular Estética Plus',
  },
  {
    id: 'plan-family',
    tier: 'Hasta 4 integrantes',
    name: 'Familia VIP',
    monthlyPrice: 269_000,
    annualDiscountPercent: 20,
    badge: 'AHORRO FAMILIAR',
    subtitle: 'Cobertura preventiva integral para adultos y niños en un único plan mensual.',
    discountPercent: 15,
    features: [
      'Cubre titular y hasta 3 familiares directos',
      'Limpiezas AirFlow semestrales para todos',
      'Odontopediatría preventiva y flúor incluidos',
      '15% dto. en ortodoncia invisible y estética',
      'Historial y cuotas centralizados en el portal',
    ],
    cta: 'Elegir Familia VIP',
  },
];

export const PLAN_COMPARISON = [
  { feature: 'Profilaxis AirFlow al año', essential: '2 sesiones', plus: '3 sesiones', family: '2 por integrante' },
  { feature: 'Escaneo 3D iTero 5D', essential: '1 / año', plus: '2 / año', family: '1 por integrante' },
  { feature: 'Aclaramiento LED clínico', essential: '10% dto.', plus: '1 incluido / año', family: '1 incluido titular' },
  { feature: 'Descuento en carillas e implantes', essential: '10%', plus: '20%', family: '15%' },
  { feature: 'Prioridad en urgencias', essential: 'Incluido', plus: 'Prioridad alta', family: 'Incluido (todos)' },
  { feature: 'Odontopediatría preventiva', essential: '10% dto.', plus: '20% dto.', family: 'Incluido' },
];
