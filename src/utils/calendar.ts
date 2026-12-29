import { BRAND } from '../config/brand';

export interface CalendarEvent {
  code: string;
  title: string;
  description: string;
  dateISO: string; // YYYY-MM-DD
  timeLabel: string; // e.g. "10:30 AM"
  durationMinutes?: number;
  location?: string;
}

function parseTimeTo24(label: string): { hours: number; minutes: number } {
  const m = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return { hours: 10, minutes: 30 };
  let h = Number(m[1]);
  const min = Number(m[2]);
  const mer = m[3].toUpperCase();
  if (mer === 'PM' && h < 12) h += 12;
  if (mer === 'AM' && h === 12) h = 0;
  return { hours: h, minutes: min };
}

function toIcsDateTime(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
}

function escapeIcs(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(event: CalendarEvent): string {
  const [y, m, d] = event.dateISO.split('-').map(Number);
  const { hours, minutes } = parseTimeTo24(event.timeLabel);
  const start = new Date(y, m - 1, d, hours, minutes);
  const end = new Date(start.getTime() + (event.durationMinutes ?? 45) * 60_000);
  const dates = `${toIcsDateTime(start)}/${toIcsDateTime(end)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} · ${BRAND.name}`,
    details: event.description,
    location: event.location ?? BRAND.addressFull,
    dates,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(event: CalendarEvent): void {
  const [y, m, d] = event.dateISO.split('-').map(Number);
  const { hours, minutes } = parseTimeTo24(event.timeLabel);
  const start = new Date(y, m - 1, d, hours, minutes);
  const end = new Date(start.getTime() + (event.durationMinutes ?? 45) * 60_000);
  const stamp = toIcsDateTime(new Date());

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${BRAND.name}//Citas//ES`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.code}@${BRAND.domain}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsDateTime(start)}`,
    `DTEND:${toIcsDateTime(end)}`,
    `SUMMARY:${escapeIcs(`${event.title} · ${BRAND.name}`)}`,
    `DESCRIPTION:${escapeIcs(event.description)}`,
    `LOCATION:${escapeIcs(event.location ?? BRAND.addressFull)}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(`Recordatorio de cita en ${BRAND.name}`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cita-${event.code.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
