import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CreditCard,
  FileText,
  MessageCircle,
  QrCode,
  ScanLine,
  Send,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { useClinic, type Appointment } from '../context/ClinicContext';
import { MEMBERSHIP_PLANS } from '../data/plans';
import { assetUrl } from '../config/brand';
import { capitalizeFirst, formatReadableDate, formatShortDateCO, getNextBusinessDays } from '../utils/format';
import { QrPassCard } from '../components/QrPassCard';

type Tab = 'resumen' | 'citas' | 'dsd' | 'pagos' | 'mensajes';

export const PatientPortalPage: React.FC = () => {
  const {
    appointments,
    portalMessages,
    activePlanId,
    cancelAppointment,
    rescheduleAppointment,
    addPortalMessage,
  } = useClinic();

  const [tab, setTab] = useState<Tab>('resumen');
  const [qrModalApt, setQrModalApt] = useState<Appointment | null>(null);
  const [viewerImage, setViewerImage] = useState<{ title: string; img: string; meta: string } | null>(null);
  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null);
  const [newDate, setNewDate] = useState(getNextBusinessDays(8, false)[2]);
  const [newTime, setNewTime] = useState('03:15 PM');
  const [msgText, setMsgText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const activeAppointments = appointments.filter((a) => a.status !== 'cancelada');
  const nextAppt = activeAppointments[0] ?? appointments[0];
  const currentPlan = MEMBERSHIP_PLANS.find((p) => p.id === activePlanId) ?? MEMBERSHIP_PLANS[1];

  const patientFullName = nextAppt?.patientName || 'Natalia Mejía Osorio';
  const patientFirstName = patientFullName.trim().split(/\s+/)[0] || 'Natalia';
  const patientInitials = patientFullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || 'NM';

  useEffect(() => {
    if (tab === 'mensajes') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [portalMessages.length, tab]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    addPortalMessage(msgText);
    setMsgText('');
  };

  const navItems: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'resumen', label: 'Resumen Clínico', icon: Sparkles },
    { id: 'citas', label: `Mis Citas (${activeAppointments.length})`, icon: Calendar },
    { id: 'dsd', label: 'Mi Diseño 3D & RX', icon: ScanLine },
    { id: 'pagos', label: 'Pagos & Cuotas', icon: CreditCard },
    { id: 'mensajes', label: 'Chat con mi Doctora', icon: MessageCircle },
  ];

  return (
    <div className="bg-porcelain py-6 lg:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-line bg-white shadow-clinical lg:grid-cols-12">
          {/* Dark sidebar */}
          <aside className="flex flex-col justify-between gap-6 bg-pine p-5 text-white lg:col-span-3 lg:p-6">
            <div className="space-y-6">
              <div>
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold-light">
                  Portal del Paciente · Demo Interactiva
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-light/60 bg-pine-soft font-display text-[14px] font-bold text-gold-light">
                    {patientInitials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14.5px] font-extrabold text-white">
                      {patientFullName}
                    </p>
                    <p className="text-[12px] text-gold-light">Plan {currentPlan.name}</p>
                  </div>
                </div>
              </div>

              <nav className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible">
                {navItems.map((it) => {
                  const Icon = it.icon;
                  const active = tab === it.id;
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => setTab(it.id)}
                      className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-bold transition-colors ${
                        active
                          ? 'border-gold bg-pine-soft text-white'
                          : 'border-transparent text-[#C7D8D4] hover:bg-pine-soft/60 hover:text-white'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? 'text-gold-light' : 'text-[#9DB6B0]'}`} />
                      {it.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="hidden border-t border-pine-mid pt-4 lg:block">
              <Link
                to="/agendar"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-[13px] font-extrabold text-pine hover:bg-gold-light"
              >
                <Calendar className="h-4 w-4" />
                Agendar nueva cita
              </Link>
            </div>
          </aside>

          {/* Main portal area */}
          <div className="space-y-6 bg-porcelain/60 p-5 md:p-8 lg:col-span-9">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-[26px] font-bold text-pine md:text-[30px]">
                  Hola, {patientFirstName} — Tu sonrisa va en Fase 2 de 4
                </h1>
                <p className="text-[12.5px] text-muted">
                  Todos los cambios que hagas (nuevas citas, reprogramaciones, chat) se guardan en tu navegador.
                </p>
              </div>
              <Link
                to="/agendar"
                className="inline-flex w-fit items-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-[13px] font-bold text-white hover:bg-teal-hover"
              >
                <Calendar className="h-4 w-4" />
                Nueva Cita
              </Link>
            </div>

            {tab === 'resumen' && (
              <div className="space-y-6">
                {/* KPIs */}
                <div className="grid grid-cols-2 gap-3.5 xl:grid-cols-4">
                  {[
                    { label: 'PROGRESO', value: '50%', sub: 'Fase 2: Mock-up 3D', color: 'text-teal-hover' },
                    {
                      label: 'PRÓXIMA CITA',
                      value: nextAppt ? formatShortDateCO(nextAppt.dateISO) : '—',
                      sub: nextAppt ? nextAppt.timeLabel : 'Sin citas',
                      color: 'text-pine',
                    },
                    { label: 'CUOTAS AL DÍA', value: '4 / 12', sub: '01 feb 2027 · $\u00A0340k', color: 'text-gold-text' },
                    { label: 'ESTUDIOS 3D', value: '2 docs', sub: 'DSD v2 & CBCT', color: 'text-wa-hover' },
                  ].map((k) => (
                    <div key={k.label} className="rounded-2xl border border-line bg-white p-4 shadow-clinical-sm">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-muted">{k.label}</p>
                      <p className={`mt-1 font-display text-[26px] font-bold ${k.color}`}>{k.value}</p>
                      <p className="text-[11.5px] text-muted">{k.sub}</p>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>

                {/* Next Appointment Highlight + Timeline */}
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                  {nextAppt && (
                    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold bg-pine p-6 text-white sm:flex-row sm:items-center xl:col-span-7">
                      <div className="space-y-2">
                        <span className="inline-flex rounded-full bg-gold/25 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.1em] text-gold-light">
                          Próxima cita · #{nextAppt.code}
                        </span>
                        <h2 className="font-display text-[22px] font-bold leading-snug text-white">
                          {nextAppt.treatmentTitle}
                        </h2>
                        <p className="text-[12.5px] text-[#C7D8D4]">
                          {capitalizeFirst(formatReadableDate(nextAppt.dateISO))} · {nextAppt.timeLabel}
                        </p>
                        <p className="text-[12.5px] text-gold-light">{nextAppt.doctorName}</p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setQrModalApt(nextAppt)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-gold px-3.5 py-2 text-[12px] font-extrabold text-pine"
                          >
                            <QrCode className="h-3.5 w-3.5" />
                            Abrir QR
                          </button>
                          <button
                            type="button"
                            onClick={() => setRescheduleTarget(nextAppt)}
                            className="rounded-lg border border-pine-mid bg-pine-soft px-3.5 py-2 text-[12px] font-bold text-white hover:border-gold-light"
                          >
                            Reprogramar
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 rounded-2xl border border-line bg-white p-5 shadow-clinical-sm xl:col-span-5">
                    <div className="flex items-center justify-between text-[13.5px] font-extrabold text-pine">
                      <span>Plan: Diseño de Sonrisa 3D</span>
                      <span className="text-teal-hover">50%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-mist">
                      <div className="h-full w-1/2 rounded-full bg-teal" />
                    </div>
                    <ul className="space-y-2 pt-1 text-[12.5px]">
                      <li className="font-semibold text-teal-hover">• 1. Escaneo iTero 5D y DSD (Completado)</li>
                      <li className="font-extrabold text-pine">› 2. Prueba Mock-up en boca (En curso)</li>
                      <li className="text-muted">– 3. Laboratorio E-Max CAD/CAM</li>
                      <li className="text-muted">– 4. Cementación y control final</li>
                    </ul>
                  </div>
                </div>

                {/* Files preview */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    { title: 'Mi Simulación Digital DSD v2', img: 'images/tech_scanner.jpg', meta: 'Aprobada · Tono BL4 · Escáner iTero 5D' },
                    { title: 'Radiografía Panorámica + CBCT', img: 'images/tech_consult.jpg', meta: 'Estudio 3D completo de alta resolución' },
                  ].map((doc) => (
                    <div key={doc.title} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-clinical-sm">
                      <img src={assetUrl(doc.img)} alt={doc.title} className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="truncate text-[14px] font-extrabold text-pine">{doc.title}</p>
                        <p className="text-[11.5px] text-muted">{doc.meta}</p>
                        <button
                          type="button"
                          onClick={() => setViewerImage(doc)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-teal-border bg-teal-tint px-3 py-1.5 text-[12px] font-bold text-teal-hover hover:bg-teal hover:text-white"
                        >
                          <ZoomIn className="h-3.5 w-3.5" />
                          Abrir visor
                        </button>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
              </div>
            )}

            {tab === 'citas' && (
              <div className="space-y-4">
                {appointments.map((apt) => (
                  <div key={apt.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-clinical-sm sm:flex-row sm:items-center">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[12px] font-extrabold text-pine">#{apt.code}</span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase ${
                            apt.status === 'cancelada'
                              ? 'bg-danger-tint text-danger'
                              : 'bg-wa-tint text-wa-hover'
                          }`}
                        >
                          {apt.status}
                        </span>
                      </div>
                      <p className="font-display text-[19px] font-bold text-pine">{apt.treatmentTitle}</p>
                      <p className="text-[13px] text-muted">
                        {capitalizeFirst(formatReadableDate(apt.dateISO))} · {apt.timeLabel} · {apt.doctorName}
                      </p>
                    </div>
                    {apt.status !== 'cancelada' && (
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setQrModalApt(apt)}
                          className="rounded-xl bg-pine px-3.5 py-2 text-[12px] font-bold text-white"
                        >
                          Ver QR
                        </button>
                        <button
                          type="button"
                          onClick={() => setRescheduleTarget(apt)}
                          className="rounded-xl border border-line-strong bg-porcelain px-3.5 py-2 text-[12px] font-bold text-pine"
                        >
                          Reprogramar
                        </button>
                        <button
                          type="button"
                          onClick={() => cancelAppointment(apt.id)}
                          className="rounded-xl border border-danger-border bg-danger-tint px-3.5 py-2 text-[12px] font-bold text-danger"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {tab === 'dsd' && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {[
                  { title: 'Simulación DSD v2 (BL4)', img: 'images/tech_scanner.jpg', meta: 'Escáner iTero 5D · Listo para mock-up' },
                  { title: 'Planificación CBCT Implantología', img: 'images/tech_consult.jpg', meta: 'Tomografía 3D de baja radiación' },
                  { title: 'Registro Fotográfico Inicial', img: 'images/patient_mirror.jpg', meta: 'Sesión de diagnóstico facial' },
                  { title: 'Suite de Control Clínico', img: 'images/patient_consult.jpg', meta: 'Evaluación con especialista' },
                ].map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setViewerImage(item)}
                    className="group overflow-hidden rounded-2xl border border-line bg-white text-left shadow-clinical-sm"
                  >
                    <img
                      src={assetUrl(item.img)}
                      alt={item.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="p-4">
                      <p className="flex items-center gap-1.5 text-[14.5px] font-extrabold text-pine">
                        <FileText className="h-4 w-4 text-teal" />
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted">{item.meta}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {tab === 'pagos' && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-gold-border bg-white p-6 shadow-clinical-sm">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-teal-hover">
                    Estado de financiación directa 0%
                  </p>
                  <p className="mt-1 font-display text-[30px] font-bold text-pine">$ 1.360.000 pagados de $ 4.080.000</p>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-mist">
                    <div className="h-full w-1/3 rounded-full bg-gold" />
                  </div>
                  <p className="mt-2 text-[12.5px] text-muted">4 de 12 cuotas al día · Próximo vencimiento: 01 feb 2027 ($&nbsp;340.000&nbsp;COP)</p>
                </div>
                <div className="rounded-2xl border border-line bg-white p-5 shadow-clinical-sm">
                  <p className="font-display text-[19px] font-bold text-pine">Membresía activa: {currentPlan.name}</p>
                  <p className="mt-1 text-[13px] text-muted">{currentPlan.subtitle}</p>
                  <Link to="/planes" className="mt-3 inline-flex text-[13px] font-extrabold text-teal-hover hover:underline">
                    Cambiar plan o simular nuevas cuotas ›
                  </Link>
                </div>
              </div>
            )}

            {tab === 'mensajes' && (
              <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-clinical-sm">
                <div className="max-h-80 space-y-3 overflow-y-auto p-5">
                  {portalMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`max-w-[85%] rounded-2xl p-3.5 text-[13px] ${
                        m.sender === 'patient'
                          ? 'ml-auto bg-teal text-white'
                          : 'border border-line bg-porcelain text-ink'
                      }`}
                    >
                      <p className={`text-[10.5px] font-extrabold ${m.sender === 'patient' ? 'text-teal-tint' : 'text-teal-hover'}`}>
                        {m.author} · {m.timestamp}
                      </p>
                      <p className="mt-1 leading-relaxed">{m.text}</p>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-line p-3.5">
                  <input
                    type="text"
                    value={msgText}
                    onChange={(e) => setMsgText(e.target.value)}
                    placeholder="Escribe una duda a tu especialista..."
                    className="flex-1 rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13px] focus:border-teal focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2.5 text-[13px] font-bold text-white hover:bg-teal-hover"
                  >
                    <Send className="h-4 w-4" />
                    Enviar
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* QR Modal */}
      {qrModalApt && (
        <div role="dialog" aria-modal="true" aria-label="Pase QR de cita" className="fixed inset-0 z-50 flex items-center justify-center bg-pine/75 p-4 backdrop-blur-sm" onClick={() => setQrModalApt(null)}>
          <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                aria-label="Cerrar QR"
                onClick={() => setQrModalApt(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-pine"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <QrPassCard appointment={qrModalApt} />
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleTarget && (
        <div role="dialog" aria-modal="true" aria-label="Reprogramar cita" className="fixed inset-0 z-50 flex items-center justify-center bg-pine/75 p-4 backdrop-blur-sm" onClick={() => setRescheduleTarget(null)}>
          <div className="w-full max-w-md space-y-4 rounded-3xl border border-gold-border bg-white p-6 shadow-clinical" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-[22px] font-bold text-pine">
              Reprogramar cita #{rescheduleTarget.code}
            </h3>
            <label className="block text-[12.5px] font-bold text-ink">
              Nueva fecha
              <input
                type="date"
                value={newDate}
                min={getNextBusinessDays(2, true)[0]}
                onChange={(e) => setNewDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px]"
              />
            </label>
            <label className="block text-[12.5px] font-bold text-ink">
              Nuevo horario
              <select
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px]"
              >
                {['08:00 AM', '09:15 AM', '10:30 AM', '02:00 PM', '03:15 PM', '04:30 PM'].map((tm) => (
                  <option key={tm}>{tm}</option>
                ))}
              </select>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="rounded-xl border border-line-strong px-4 py-2.5 text-[13px] font-bold text-pine"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  rescheduleAppointment(rescheduleTarget.id, newDate, newTime);
                  setRescheduleTarget(null);
                }}
                className="rounded-xl bg-teal px-5 py-2.5 text-[13px] font-bold text-white"
              >
                Guardar nueva fecha
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Study Image Lightbox */}
      {viewerImage && (
        <div role="dialog" aria-modal="true" aria-label={viewerImage.title} className="fixed inset-0 z-50 flex items-center justify-center bg-pine/85 p-4 backdrop-blur-sm" onClick={() => setViewerImage(null)}>
          <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-gold-border bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <div>
                <p className="font-display text-[18px] font-bold text-pine">{viewerImage.title}</p>
                <p className="text-[12px] text-muted">{viewerImage.meta}</p>
              </div>
              <button
                type="button"
                aria-label="Cerrar visor"
                onClick={() => setViewerImage(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-mist text-pine"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img src={assetUrl(viewerImage.img)} alt={viewerImage.title} className="max-h-[70vh] w-full object-contain bg-pine" />
          </div>
        </div>
      )}
    </div>
  );
};
