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
    subtitle: 'Ideal para mantener encías sanas y prevenir caries todo el año sin sorpresas.',
    discountPercent: 10,
    features: [
      '2 profilaxis AirFlow® con agua tibia al año',
      '1 escaneo intraoral iTero 5D anual de control',
      'Radiografías periapicales ilimitadas',
      '10% dto. en estética, implantes y ortodoncia',
      'Atención prioritaria en urgencias 24/7',
    ],
    cta: 'Elegir Essential',
  },
  {
    id: 'plan-plus',
    tier: 'Más Elegido',
    name: 'Estética Plus',
    monthlyPrice: 149_000,
    annualDiscountPercent: 18,
    badge: 'POPULAR',
    featured: true,
    subtitle: 'Nuestra membresía insignia para sonrisa luminosa, control 3D y beneficios VIP.',
    discountPercent: 20,
    features: [
      '3 profilaxis AirFlow® + pulido biomimético / año',
      '1 sesión de aclaramiento LED frío al año',
      'Simulación DSD + fotografías clínicas de control',
      '20% dto. en carillas E-Max e implantes CBCT',
      'Urgencias 24/7 con prioridad VIP sin espera',
      'Placa protectora nocturna incluida el primer año',
    ],
    cta: 'Activar Estética Plus',
  },
  {
    id: 'plan-family',
    tier: 'Hasta 4 Integrantes',
    name: 'Familia VIP',
    monthlyPrice: 269_000,
    annualDiscountPercent: 20,
    badge: 'AHORRO 35%',
    subtitle: 'Cobertura preventiva y estética integral para adultos y niños en un solo plan.',
    discountPercent: 15,
    features: [
      'Cubre titular + 3 familiares directos',
      'Limpiezas AirFlow® semestrales para todos',
      'Odontopediatría, sellantes y flúor sin costo',
      '15% dto. en ortodoncia invisible para todos',
      'Portal familiar unificado con historial y cuotas',
    ],
    cta: 'Elegir Familia VIP',
  },
];

export const PLAN_COMPARISON = [
  { feature: 'Profilaxis AirFlow® al año', essential: '2 sesiones', plus: '3 sesiones', family: '2 por integrante' },
  { feature: 'Escaneo 3D iTero 5D', essential: '1 / año', plus: '2 / año', family: '1 por integrante' },
  { feature: 'Aclaramiento LED clínico', essential: '15% dto.', plus: '1 incluido / año', family: '1 incluido titular' },
  { feature: 'Descuento en carillas e implantes', essential: '10%', plus: '20%', family: '15%' },
  { feature: 'Urgencias 24/7 prioritarias', essential: 'Incluido', plus: 'VIP < 60 min', family: 'Incluido (todos)' },
  { feature: 'Odontopediatría preventiva', essential: '10% dto.', plus: '20% dto.', family: 'Incluido gratis' },
];
