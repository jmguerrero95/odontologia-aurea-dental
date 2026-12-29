import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageCircle,
  Navigation,
  Phone,
  ShieldAlert,
} from 'lucide-react';
import { EMERGENCY_TYPES } from '../data/emergencies';
import { assetUrl, BRAND } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/format';
import { useClinic } from '../context/ClinicContext';

export const EmergenciesPage: React.FC = () => {
  const { addEmergencyAlert, emergencyAlerts } = useClinic();
  const [selectedId, setSelectedId] = useState(EMERGENCY_TYPES[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState(EMERGENCY_TYPES[0].title);
  const [submitted, setSubmitted] = useState(false);
  const [showOsmLive, setShowOsmLive] = useState(false);

  const selected = EMERGENCY_TYPES.find((e) => e.id === selectedId) ?? EMERGENCY_TYPES[0];
  const waEmergency = buildWhatsAppUrl(
    `URGENCIA 24/7 en ${BRAND.name}: presento "${selected.title}". Necesito atención prioritaria hoy.`,
    true
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    addEmergencyAlert({ name: name.trim(), phone: phone.trim(), reason });
    setSubmitted(true);
    setName('');
    setPhone('');
  };

  return (
    <div className="bg-porcelain">
      {/* Emergency Hero + Interactive Triage */}
      <section className="border-b border-danger-border bg-danger-tint py-10 lg:py-14">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-danger-border bg-white px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-danger">
                <span className="h-2 w-2 rounded-full bg-danger" />
                Atención prioritaria 24/7 · menos de 2 horas
              </span>
              <h1 className="font-display text-[34px] font-bold leading-tight text-pine md:text-[44px]">
                Urgencias Odontológicas Sin Espera
              </h1>
              <p className="text-[15px] leading-relaxed text-[#6E3028]">
                Si presentas dolor agudo, fractura o inflamación, nuestro especialista de guardia te atiende hoy mismo
                en sede {BRAND.zone}.
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={`tel:${BRAND.emergencyHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-danger px-6 py-3.5 text-[14.5px] font-extrabold text-white shadow-sm hover:bg-danger-hover"
              >
                <Phone className="h-4 w-4" />
                Llamar {BRAND.emergencyDisplay.replace('+57 ', '')}
              </a>
              <a
                href={waEmergency}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-wa px-6 py-3 text-[13.5px] font-bold text-white hover:bg-wa-hover"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Guardia 24/7
              </a>
            </div>
          </div>

          {/* 4 interactive triage cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {EMERGENCY_TYPES.map((em) => {
              const active = em.id === selected.id;
              return (
                <button
                  key={em.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(em.id);
                    setReason(em.title);
                  }}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? 'border-danger bg-white ring-2 ring-danger/25 shadow-clinical-sm'
                      : 'border-danger-border bg-white/80 hover:bg-white'
                  }`}
                >
                  <span className="inline-flex rounded-full border border-danger-border bg-danger-tint px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-danger">
                    {em.eta}
                  </span>
                  <h2 className="mt-2.5 text-[15.5px] font-extrabold text-pine">{em.title}</h2>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{em.shortDesc}</p>
                </button>
              );
            })}
          </div>

          {/* First aid instructions for selected emergency */}
          <div className="rounded-2xl border border-danger-border bg-white p-6 shadow-clinical-sm">
            <div className="flex items-center gap-2.5 text-danger">
              <ShieldAlert className="h-5 w-5" />
              <h3 className="font-display text-[20px] font-bold text-pine">
                Primeros auxilios inmediatos: {selected.title}
              </h3>
            </div>
            <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {selected.firstAid.map((step, i) => (
                <li key={i} className="flex gap-2.5 rounded-xl border border-line bg-porcelain p-3.5 text-[13px] text-ink">
                  <span className="font-extrabold text-danger">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Schedule distinction: regular hours vs after-hours emergency guard */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-clinical-sm">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal-hover">
              <Clock className="h-5 w-5" />
            </span>
            <div className="space-y-1 text-[13px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-hover">
                Horario regular de clínica
              </p>
              <p className="font-bold text-pine">{BRAND.hoursRegularSummary}</p>
              <p className="text-muted">Citas programadas, valoraciones y controles.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 font-semibold">
                <a href={`tel:${BRAND.phoneHref}`} className="text-pine hover:text-teal">
                  Citas: {BRAND.phoneDisplay}
                </a>
                <a href={`mailto:${BRAND.email}`} className="text-teal-hover hover:underline">
                  <Mail className="mr-1 inline h-3.5 w-3.5" />
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-danger-border bg-white p-5 shadow-clinical-sm">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-danger-tint text-danger">
              <Phone className="h-5 w-5" />
            </span>
            <div className="space-y-1 text-[13px]">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-danger">
                Guardia de urgencias 24/7
              </p>
              <p className="font-bold text-pine">{BRAND.hoursEmergency}</p>
              <p className="text-muted">Línea exclusiva para dolor agudo, fracturas o trauma dental.</p>
              <p className="pt-1 font-bold">
                <a href={`tel:${BRAND.emergencyHref}`} className="text-danger hover:underline">
                  Guardia 24/7: {BRAND.emergencyDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Priority Callback Form + Real OpenStreetMap */}
      <section id="mapa" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm md:p-8 lg:col-span-5"
          >
            <h2 className="font-display text-[25px] font-bold text-pine">
              Solicitar llamada de triaje en 5 min
            </h2>
            <p className="text-[13px] text-muted">
              Nuestro odontólogo de turno te contacta de inmediato para coordinar tu llegada sin espera.
            </p>

            {submitted && (
              <div className="flex items-start gap-2.5 rounded-xl border border-wa-border bg-wa-tint p-3.5 text-[12.5px] font-semibold text-pine">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-wa-hover" />
                <span>Solicitud prioritaria registrada. Mantén tu teléfono disponible.</span>
              </div>
            )}

            <label className="block text-[12px] font-bold text-ink">
              Nombre completo *
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Carlos Andrés Mejía"
                className="mt-1.5 w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] focus:border-danger focus:bg-white focus:outline-none"
              />
            </label>
            <label className="block text-[12px] font-bold text-ink">
              Celular / WhatsApp *
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+57 310 000 0000"
                className="mt-1.5 w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] focus:border-danger focus:bg-white focus:outline-none"
              />
            </label>
            <label className="block text-[12px] font-bold text-ink">
              Motivo de urgencia
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] focus:border-danger focus:bg-white focus:outline-none"
              >
                {EMERGENCY_TYPES.map((em) => (
                  <option key={em.id} value={em.title}>
                    {em.title}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-danger px-5 py-3.5 text-[14px] font-extrabold text-white transition-colors hover:bg-danger-hover"
            >
              Enviar Solicitud Prioritaria
            </button>

            {emergencyAlerts.length > 0 && (
              <p className="text-[11.5px] font-semibold text-teal-hover">
                Última alerta registrada: {emergencyAlerts[0].reason} ({emergencyAlerts[0].phone})
              </p>
            )}
          </form>

          {/* Architectural Clinic Map + Optional Live OpenStreetMap Toggle */}
          <div className="space-y-4 lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border-2 border-gold-border bg-mist shadow-clinical-sm">
              {showOsmLive ? (
                <iframe
                  title={`Ubicación de ${BRAND.name} en ${BRAND.zone}`}
                  src={BRAND.osmEmbedUrl}
                  className="h-[360px] w-full border-0 md:h-[400px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="relative h-[360px] w-full md:h-[400px]">
                  <img
                    src={assetUrl('images/clinic_map.jpg')}
                    alt={`Mapa de ubicación de ${BRAND.name} en ${BRAND.zone}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-border bg-white/95 p-4 shadow-clinical backdrop-blur-sm sm:right-auto sm:max-w-sm">
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-teal-hover">
                        {BRAND.name} · {BRAND.zone}
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-bold text-pine">{BRAND.addressShort}</p>
                      <p className="text-[11.5px] text-muted">{BRAND.parking}</p>
                    </div>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => setShowOsmLive((v) => !v)}
                className="absolute right-3 top-3 rounded-xl border border-line-strong bg-white/95 px-3 py-1.5 text-[11.5px] font-bold text-pine shadow-sm backdrop-blur-sm hover:bg-white"
              >
                {showOsmLive ? 'Ver mapa ilustrado' : 'Mapa interactivo OSM'}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-line bg-white p-5 shadow-clinical-sm sm:grid-cols-3">
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-teal-hover">Dirección</p>
                <p className="mt-0.5 text-[13px] font-bold text-pine">{BRAND.addressShort}</p>
              </div>
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-teal-hover">Parqueadero</p>
                <p className="mt-0.5 text-[13px] font-bold text-pine">{BRAND.parking}</p>
              </div>
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.1em] text-teal-hover">Acceso</p>
                <p className="mt-0.5 text-[13px] font-bold text-pine">{BRAND.accessibility}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-pine px-5 py-2.5 text-[13px] font-bold text-white hover:bg-pine-soft"
              >
                <ExternalLink className="h-4 w-4 text-gold-light" />
                Abrir en Google Maps
              </a>
              <a
                href={BRAND.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-teal-border bg-teal-tint px-5 py-2.5 text-[13px] font-bold text-teal-hover hover:bg-teal hover:text-white"
              >
                <Navigation className="h-4 w-4" />
                Ir con Waze
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
