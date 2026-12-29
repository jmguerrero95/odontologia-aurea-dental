import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { DOCTORS } from '../data/doctors';
import { assetUrl, BRAND } from '../config/brand';
import { capitalizeFirst, formatCOPNbsp, formatReadableDate, getNextBusinessDays } from '../utils/format';
import { useClinic } from '../context/ClinicContext';

const MORNING_SLOTS = ['08:00 AM', '09:15 AM', '10:30 AM', '11:45 AM'];
const AFTERNOON_SLOTS = ['02:00 PM', '03:15 PM', '04:30 PM', '05:45 PM'];
const EMERGENCY_SLOTS = ['En 45 min (Hoy)', 'En 90 min (Hoy)', '06:30 PM (Guardia)', '08:00 PM (Guardia)'];

export const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookingPrefill, clearBookingPrefill, addAppointment } = useClinic();

  const businessDays = useMemo(() => getNextBusinessDays(12, true), []);
  const initialTr = TREATMENTS.find((t) => t.slug === bookingPrefill.treatmentSlug) ?? TREATMENTS[0];
  const initialDoc = DOCTORS.find((d) => d.id === (bookingPrefill.doctorId || initialTr.doctorId)) ?? DOCTORS[0];

  const [step, setStep] = useState<1 | 2 | 3>(bookingPrefill.treatmentSlug ? 3 : 1);
  const [treatmentSlug, setTreatmentSlug] = useState(initialTr.slug);
  const [doctorId, setDoctorId] = useState(initialDoc.id);
  const [isEmergency, setIsEmergency] = useState(Boolean(bookingPrefill.isEmergency));
  const [dateISO, setDateISO] = useState(
    bookingPrefill.dateISO && businessDays.includes(bookingPrefill.dateISO)
      ? bookingPrefill.dateISO
      : businessDays[0]
  );
  const [timeLabel, setTimeLabel] = useState(isEmergency ? EMERGENCY_SLOTS[0] : '10:30 AM');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [insurance, setInsurance] = useState('Ninguno / Particular');
  const [notes, setNotes] = useState(bookingPrefill.financingSummary ?? '');
  const [formError, setFormError] = useState<string | null>(null);

  const selectedTreatment = TREATMENTS.find((t) => t.slug === treatmentSlug) ?? TREATMENTS[0];
  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];

  const handleToggleEmergency = () => {
    setIsEmergency((prev) => {
      const next = !prev;
      setTimeLabel(next ? EMERGENCY_SLOTS[0] : '10:30 AM');
      if (next) setDateISO(businessDays[0]);
      return next;
    });
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientName.trim().length < 3) {
      setFormError('Ingresa tu nombre completo para generar tu pase QR.');
      return;
    }
    if (patientPhone.replace(/\D/g, '').length < 7) {
      setFormError('Ingresa un número de WhatsApp válido.');
      return;
    }
    if (!patientEmail.includes('@')) {
      setFormError('Ingresa un correo electrónico válido para enviarte el recordatorio.');
      return;
    }
    setFormError(null);

    addAppointment({
      treatmentSlug: selectedTreatment.slug,
      treatmentTitle: isEmergency ? `Urgencia: ${selectedTreatment.shortTitle}` : `Valoración: ${selectedTreatment.shortTitle}`,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      dateISO,
      timeLabel,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      patientEmail: patientEmail.trim(),
      insurance: insurance === 'Ninguno / Particular' ? undefined : insurance,
      notes: notes.trim() || undefined,
      isEmergency,
      priceEstimate: isEmergency ? 95_000 : 120_000,
    });
    clearBookingPrefill();
    navigate('/confirmacion');
  };

  return (
    <div className="bg-porcelain py-8 lg:py-12">
      <div className="mx-auto max-w-7xl space-y-7 px-4 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
            <span className="h-[2px] w-5 rounded-full bg-gold" />
            Reserva en 60 segundos
          </span>
          <h1 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[42px]">
            Agenda tu valoración digital 3D
          </h1>
          <p className="text-[14.5px] text-muted">
            Confirmación inmediata con código QR de check-in, archivo de calendario .ics y recordatorio por WhatsApp.
          </p>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-3 shadow-clinical-sm sm:flex sm:items-center sm:justify-between sm:px-7 sm:py-4">
          {[
            { n: 1 as const, label: 'Tratamiento' },
            { n: 2 as const, label: 'Especialista' },
            { n: 3 as const, label: 'Fecha y Datos' },
          ].map((item, idx) => {
            const done = step > item.n;
            const active = step === item.n;
            return (
              <React.Fragment key={item.n}>
                <button
                  type="button"
                  onClick={() => setStep(item.n)}
                  className="flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:justify-start sm:gap-2.5 sm:text-left"
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-[12px] font-extrabold ${
                      done
                        ? 'border-teal bg-teal text-white'
                        : active
                          ? 'border-gold bg-pine text-gold-light ring-2 ring-gold/30'
                          : 'border-line bg-mist text-muted'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" /> : item.n}
                  </span>
                  <span
                    className={`text-[11px] leading-tight sm:text-[13.5px] ${
                      active ? 'font-extrabold text-pine' : done ? 'font-bold text-teal-hover' : 'font-semibold text-muted'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
                {idx < 2 && (
                  <span className={`hidden h-[2px] flex-1 mx-4 rounded-full sm:block ${step > item.n ? 'bg-teal' : 'bg-line'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Wizard Form */}
          <form onSubmit={handleConfirm} className="space-y-6 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm md:p-8 lg:col-span-8">
            {/* Urgency toggle */}
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-danger-border bg-danger-tint p-4">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 text-danger" />
                <div>
                  <p className="text-[13.5px] font-extrabold text-pine">
                    ¿Es una urgencia odontológica?
                  </p>
                  <p className="text-[12px] text-[#6E3028]">
                    Actívalo para ver horarios prioritarios para HOY mismo.
                  </p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isEmergency}
                aria-label="Es urgencia odontológica"
                onClick={handleToggleEmergency}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                  isEmergency ? 'bg-danger' : 'bg-[#D9B6B0]'
                }`}
              >
                <span
                  className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    isEmergency ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-display text-[24px] font-bold text-pine">1. Selecciona el motivo o tratamiento</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TREATMENTS.map((tr) => {
                    const active = tr.slug === treatmentSlug;
                    return (
                      <button
                        key={tr.slug}
                        type="button"
                        onClick={() => {
                          setTreatmentSlug(tr.slug);
                          setDoctorId(tr.doctorId);
                        }}
                        className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                          active ? 'border-teal bg-teal-tint shadow-sm' : 'border-line bg-porcelain hover:border-line-strong'
                        }`}
                      >
                        <img
                          src={assetUrl(tr.image)}
                          alt={tr.shortTitle}
                          className="h-14 w-16 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[13.5px] font-extrabold text-pine">{tr.shortTitle}</p>
                          <p className="text-[11.5px] text-muted">{tr.duration} · Desde {formatCOPNbsp(tr.priceFrom)}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 text-[13.5px] font-bold text-white hover:bg-teal-hover"
                  >
                    Continuar a Especialista
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-display text-[24px] font-bold text-pine">2. Elige tu especialista</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {DOCTORS.map((doc) => {
                    const active = doc.id === doctorId;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setDoctorId(doc.id)}
                        className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                          active ? 'border-teal bg-teal-tint shadow-sm' : 'border-line bg-porcelain hover:border-line-strong'
                        }`}
                      >
                        <img
                          src={assetUrl(doc.image)}
                          alt={doc.name}
                          className="h-16 w-14 shrink-0 rounded-xl object-cover object-top"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-extrabold text-pine">{doc.name}</p>
                          <p className="text-[12px] font-semibold text-teal-hover">{doc.shortRole}</p>
                          <p className="text-[11px] text-muted">{doc.experienceYears} años · {doc.registry}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line-strong px-5 py-3 text-[13.5px] font-bold text-pine"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Atrás
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal px-6 py-3 text-[13.5px] font-bold text-white hover:bg-teal-hover"
                  >
                    Elegir Fecha y Hora
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-[24px] font-bold text-pine">3. Fecha, horario y tus datos</h2>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-[12.5px] font-bold text-teal-hover hover:underline"
                  >
                    Cambiar tratamiento
                  </button>
                </div>

                {/* Business day picker */}
                <div>
                  <p className="mb-2 text-[12px] font-bold text-ink">Días hábiles disponibles</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {businessDays.slice(0, 6).map((iso) => {
                      const [y, m, d] = iso.split('-').map(Number);
                      const dt = new Date(y, m - 1, d);
                      const dow = dt.toLocaleDateString('es-CO', { weekday: 'short' }).toUpperCase();
                      const active = iso === dateISO;
                      return (
                        <button
                          key={iso}
                          type="button"
                          onClick={() => setDateISO(iso)}
                          className={`rounded-xl border px-2 py-2.5 text-center transition-all ${
                            active
                              ? 'border-gold bg-pine text-white shadow-sm'
                              : 'border-line bg-porcelain text-pine hover:border-line-strong'
                          }`}
                        >
                          <span className={`block text-[10px] font-extrabold ${active ? 'text-gold-light' : 'text-muted'}`}>
                            {dow}
                          </span>
                          <span className="font-display text-[20px] font-bold">{d}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slots */}
                {isEmergency ? (
                  <div>
                    <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-danger">
                      Turnos prioritarios de urgencia hoy
                    </p>
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {EMERGENCY_SLOTS.map((tm) => (
                        <button
                          key={tm}
                          type="button"
                          onClick={() => setTimeLabel(tm)}
                          className={`rounded-xl border px-3 py-2.5 text-[12.5px] font-bold transition-colors ${
                            timeLabel === tm
                              ? 'border-danger bg-danger text-white'
                              : 'border-danger-border bg-white text-pine hover:bg-danger-tint'
                          }`}
                        >
                          {tm}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-muted">Mañana</p>
                      <div className="grid grid-cols-2 gap-2">
                        {MORNING_SLOTS.map((tm) => (
                          <button
                            key={tm}
                            type="button"
                            onClick={() => setTimeLabel(tm)}
                            className={`rounded-xl border px-3 py-2.5 text-[12.5px] font-bold transition-colors ${
                              timeLabel === tm
                                ? 'border-teal bg-teal text-white'
                                : 'border-line-strong bg-white text-ink hover:bg-teal-tint'
                            }`}
                          >
                            {tm}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-muted">Tarde</p>
                      <div className="grid grid-cols-2 gap-2">
                        {AFTERNOON_SLOTS.map((tm) => (
                          <button
                            key={tm}
                            type="button"
                            onClick={() => setTimeLabel(tm)}
                            className={`rounded-xl border px-3 py-2.5 text-[12.5px] font-bold transition-colors ${
                              timeLabel === tm
                                ? 'border-teal bg-teal text-white'
                                : 'border-line-strong bg-white text-ink hover:bg-teal-tint'
                            }`}
                          >
                            {tm}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Contact fields */}
                <div className="grid grid-cols-1 gap-4 border-t border-line pt-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-bold text-ink">Nombre completo *</span>
                    <input
                      type="text"
                      required
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Ej. Natalia Mejía Osorio"
                      className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-bold text-ink">Celular / WhatsApp *</span>
                    <input
                      type="tel"
                      required
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      placeholder="+57 310 000 0000"
                      className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-bold text-ink">Correo electrónico *</span>
                    <input
                      type="email"
                      required
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      placeholder="tu.correo@ejemplo.com"
                      className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-bold text-ink">Póliza o convenio (opcional)</span>
                    <select
                      value={insurance}
                      onChange={(e) => setInsurance(e.target.value)}
                      className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
                    >
                      <option>Ninguno / Particular</option>
                      {BRAND.insurances.map((i) => (
                        <option key={i.name} value={i.name}>
                          {i.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-[12px] font-bold text-ink">Notas clínicas o simulación</span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ej. Primera vez, sensibilidad en molares o interés en cuotas..."
                      className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>

                {formError && (
                  <p className="rounded-xl border border-danger-border bg-danger-tint px-4 py-2.5 text-[12.5px] font-semibold text-danger">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-[14.5px] font-extrabold text-white shadow-sm transition-colors ${
                    isEmergency ? 'bg-danger hover:bg-danger-hover' : 'bg-teal hover:bg-teal-hover'
                  }`}
                >
                  <Check className="h-5 w-5" />
                  {isEmergency ? 'Confirmar Cita de Urgencia Hoy' : 'Confirmar Reserva y Generar Pase QR'}
                </button>
              </div>
            )}
          </form>

          {/* Sticky Summary Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="space-y-4 rounded-3xl border-2 border-gold-border bg-white p-6 shadow-clinical">
              <span className="inline-flex rounded-full border border-teal-border bg-teal-tint px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-teal-hover">
                Resumen de tu cita
              </span>

              <div className="flex items-center gap-3.5">
                <img
                  src={assetUrl(selectedDoctor.image)}
                  alt={selectedDoctor.name}
                  className="h-16 w-14 shrink-0 rounded-xl object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-[17px] font-bold text-pine">{selectedDoctor.name}</p>
                  <p className="text-[12px] text-muted">{selectedTreatment.shortTitle}</p>
                </div>
              </div>

              <dl className="space-y-2.5 border-t border-line pt-4 text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Fecha</dt>
                  <dd className="text-right font-bold text-pine">{capitalizeFirst(formatReadableDate(dateISO))}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Hora</dt>
                  <dd className="font-bold text-pine">{timeLabel}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Sede</dt>
                  <dd className="text-right font-bold text-pine">{BRAND.zone} · {BRAND.addressShort}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Valoración</dt>
                  <dd className="tabular-nums font-bold text-teal-hover">
                    {isEmergency ? '$ 95.000 (Urgencia)' : '$ 120.000 (100% abonable)'}
                  </dd>
                </div>
              </dl>

              <p className="flex items-start gap-2 rounded-xl border border-line bg-porcelain p-3 text-[11.5px] text-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>Reprogramación o cancelación sin costo hasta 12 horas antes desde tu Portal del Paciente.</span>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
