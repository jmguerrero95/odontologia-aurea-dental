import { BRAND } from '../config/brand';

export function formatCOP(value: number): string {
  const rounded = Math.round(value);
  return `$ ${rounded.toLocaleString(BRAND.currencyLocale)}`;
}

export function formatCOPNbsp(value: number): string {
  const rounded = Math.round(value);
  return `$\u00A0${rounded.toLocaleString(BRAND.currencyLocale)}`;
}

export function formatCompactCOP(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `$\u00A0${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  return `$\u00A0${Math.round(value / 1000)}k`;
}

export function generateAppointmentCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `AUR-${num}`;
}

export function buildWhatsAppUrl(message: string, emergency = false): string {
  const phone = emergency ? BRAND.whatsappEmergency : BRAND.whatsappNumber;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function calculateFinancing(params: {
  basePrice: number;
  quantity: number;
  downPayment: number;
  discountPercent: number;
  months: number;
}) {
  const subtotal = Math.max(0, params.basePrice * params.quantity);
  const discountAmount = Math.round(subtotal * (params.discountPercent / 100));
  const afterDiscount = Math.max(0, subtotal - discountAmount);
  const effectiveDown = Math.min(afterDiscount, Math.max(0, params.downPayment));
  const financedTotal = Math.max(0, afterDiscount - effectiveDown);
  const monthlyPayment = params.months > 0 ? Math.round(financedTotal / params.months) : financedTotal;
  return {
    subtotal,
    discountAmount,
    afterDiscount,
    effectiveDown,
    financedTotal,
    monthlyPayment,
  };
}

function parseIsoDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

/** Ej: "martes, 29 de diciembre de 2026" (español natural, sin capitalizar preposiciones) */
export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const date = parseIsoDate(isoDate);
  return date.toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/** Ej: "Martes, 29 de diciembre de 2026" */
export function capitalizeFirst(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Ej: "31 dic 2026" */
export function formatShortDateCO(isoDate: string): string {
  if (!isoDate) return '';
  const date = parseIsoDate(isoDate);
  const day = date.getDate();
  const month = date.toLocaleDateString('es-CO', { month: 'short' }).replace('.', '');
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

/** Ej: "31/12/2026" */
export function formatNumericDateCO(isoDate: string): string {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
}

export function getNextBusinessDays(count = 10, includeToday = true): string[] {
  const days: string[] = [];
  const cursor = new Date();
  if (!includeToday) cursor.setDate(cursor.getDate() + 1);
  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const y = cursor.getFullYear();
      const m = String(cursor.getMonth() + 1).padStart(2, '0');
      const d = String(cursor.getDate()).padStart(2, '0');
      days.push(`${y}-${m}-${d}`);
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
