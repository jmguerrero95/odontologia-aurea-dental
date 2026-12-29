import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, Lock, ShieldCheck, User } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { QrPassCard } from '../components/QrPassCard';
import { BRAND } from '../config/brand';

export const ConfirmationPage: React.FC = () => {
  const { lastAppointment, appointments } = useClinic();
  const appointment = lastAppointment ?? appointments[0];

  if (!appointment) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-display text-[32px] font-bold text-pine">Aún no tienes una cita reciente</h1>
        <p className="mt-2 text-muted">Agenda tu valoración digital 3D para generar tu pase QR.</p>
        <Link
          to="/agendar"
          className="mt-6 inline-flex rounded-xl bg-teal px-6 py-3 text-[14px] font-bold text-white"
        >
          Ir a Agendamiento
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-porcelain py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-wa-border bg-wa-tint text-wa-hover">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <div>
                <h1 className="font-display text-[30px] font-bold leading-tight text-pine md:text-[38px]">
                  ¡Cita confirmada! #{appointment.code}
                </h1>
                <p className="mt-1 text-[14.5px] text-muted">
                  Guardamos tu cita en tu navegador y en tu Portal del Paciente. Resumen enviado a{' '}
                  <strong className="text-pine">{appointment.patientEmail}</strong>.
                </p>
              </div>
            </div>

            <QrPassCard appointment={appointment} />

            <div className="no-print flex flex-wrap gap-3">
              <Link
                to="/portal"
                className="inline-flex items-center gap-2 rounded-xl bg-pine px-6 py-3 text-[13.5px] font-bold text-white hover:bg-pine-soft"
              >
                <User className="h-4 w-4 text-gold-light" />
                Ver en mi Portal del Paciente
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-white px-6 py-3 text-[13.5px] font-bold text-pine hover:bg-mist"
              >
                Volver al inicio
              </Link>
            </div>
          </div>

          {/* Compliance & pre-visit checklist */}
          <aside className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm lg:col-span-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-hover">
              <span className="h-[2px] w-4 rounded-full bg-gold" />
              Cumplimiento & Checklist
            </span>
            <h2 className="font-display text-[22px] font-bold text-pine">Antes de tu visita</h2>

            {[
              {
                icon: ShieldCheck,
                title: 'Habilitación Secretaría de Salud',
                body: `${BRAND.healthLicense} · Bioseguridad y radiología certificada.`,
              },
              {
                icon: FileText,
                title: 'Consentimiento Informado Digital',
                body: 'Recibirás el resumen antes de cualquier procedimiento para firmarlo desde tu celular.',
              },
              {
                icon: Lock,
                title: 'Política Habeas Data (Ley 1581)',
                body: 'Tus datos e imágenes clínicas se resguardan bajo estricta confidencialidad.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-line bg-porcelain p-4">
                <p className="flex items-center gap-2 text-[13px] font-extrabold text-pine">
                  <item.icon className="h-4 w-4 text-teal" />
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </div>
  );
};
