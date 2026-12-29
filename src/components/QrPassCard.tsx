import React, { useEffect, useState } from 'react';
import { Calendar, Download, MessageCircle, Printer } from 'lucide-react';
import { BRAND } from '../config/brand';
import { generateQrSvg } from '../utils/qr';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { buildWhatsAppUrl, capitalizeFirst, formatReadableDate } from '../utils/format';
import type { Appointment } from '../context/ClinicContext';

interface QrPassCardProps {
  appointment: Appointment;
  compact?: boolean;
}

export const QrPassCard: React.FC<QrPassCardProps> = ({ appointment, compact = false }) => {
  const [qrSvg, setQrSvg] = useState<string>('');

  useEffect(() => {
    let active = true;
    const payload = [
      `${BRAND.name} | PASE DE CITA`,
      `Codigo: #${appointment.code}`,
      `Paciente: ${appointment.patientName}`,
      `Fecha: ${appointment.dateISO} ${appointment.timeLabel}`,
      `Especialista: ${appointment.doctorName}`,
      `Sede: ${BRAND.addressShort}`,
    ].join('\n');

    generateQrSvg(payload, compact ? 132 : 168)
      .then((svg) => {
        if (active) setQrSvg(svg);
      })
      .catch(() => {
        if (active) setQrSvg('');
      });

    return () => {
      active = false;
    };
  }, [appointment, compact]);

  const calEvent = {
    code: appointment.code,
    title: appointment.treatmentTitle,
    description: `Cita #${appointment.code} con ${appointment.doctorName} en ${BRAND.name}. ${BRAND.parking}.`,
    dateISO: appointment.dateISO,
    timeLabel: appointment.timeLabel,
    durationMinutes: 45,
    location: BRAND.addressFull,
  };

  const waUrl = buildWhatsAppUrl(
    `Hola ${BRAND.name}, confirmo mi cita #${appointment.code} para "${appointment.treatmentTitle}" el ${formatReadableDate(
      appointment.dateISO
    )} a las ${appointment.timeLabel} con ${appointment.doctorName}. Paciente: ${appointment.patientName}.`,
    appointment.isEmergency
  );

  return (
    <div className="rounded-2xl border-2 border-gold-border bg-white p-5 shadow-clinical md:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="mx-auto flex shrink-0 flex-col items-center rounded-2xl border border-line bg-porcelain p-3.5 sm:mx-0">
          {qrSvg ? (
            <div
              className="overflow-hidden rounded-lg bg-white p-1 [&_svg]:block [&_svg]:h-[128px] [&_svg]:w-[128px]"
              aria-label={`Código QR de la cita ${appointment.code}`}
              dangerouslySetInnerHTML={{ __html: qrSvg }}
            />
          ) : (
            <div className="flex h-[136px] w-[136px] items-center justify-center rounded-lg bg-white text-[11px] font-bold text-muted">
              Generando QR...
            </div>
          )}
          <span className="mt-2 font-mono text-[11px] font-extrabold tracking-[0.12em] text-pine">
            #{appointment.code}
          </span>
        </div>

        <dl className="grid flex-1 grid-cols-1 gap-3 text-[13.5px] sm:grid-cols-2">
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Tratamiento</dt>
            <dd className="mt-0.5 font-bold text-pine">{appointment.treatmentTitle}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Especialista</dt>
            <dd className="mt-0.5 font-bold text-pine">{appointment.doctorName}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Fecha y hora</dt>
            <dd className="mt-0.5 font-bold text-pine">
              {capitalizeFirst(formatReadableDate(appointment.dateISO))} · {appointment.timeLabel}
            </dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Sede</dt>
            <dd className="mt-0.5 font-bold text-pine">{BRAND.addressShort}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Paciente</dt>
            <dd className="mt-0.5 font-semibold text-ink">{appointment.patientName}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">Estado</dt>
            <dd className="mt-0.5">
              <span className="inline-flex rounded-full border border-wa-border bg-wa-tint px-2.5 py-0.5 text-[11px] font-extrabold uppercase text-wa-hover">
                {appointment.status}
              </span>
            </dd>
          </div>
        </dl>
      </div>

      {!compact && (
        <div className="no-print mt-6 flex flex-wrap gap-2.5 border-t border-line pt-5">
          <a
            href={buildGoogleCalendarUrl(calEvent)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-teal-hover sm:flex-initial"
          >
            <Calendar className="h-4 w-4" />
            Google Calendar
          </a>
          <button
            type="button"
            onClick={() => downloadIcsFile(calEvent)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-line-strong bg-white px-4 py-2.5 text-[13px] font-bold text-pine transition-colors hover:bg-mist sm:flex-initial"
          >
            <Download className="h-4 w-4" />
            Descargar .ICS
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-wa px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-wa-hover sm:flex-initial"
          >
            <MessageCircle className="h-4 w-4" />
            Recordatorio WhatsApp
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-porcelain px-4 py-2.5 text-[13px] font-bold text-muted transition-colors hover:text-pine"
          >
            <Printer className="h-4 w-4" />
            Imprimir
          </button>
        </div>
      )}
    </div>
  );
};
