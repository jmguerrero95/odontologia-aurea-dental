import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Award,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { DOCTORS } from '../data/doctors';
import { CLINICAL_CASES } from '../data/cases';
import { assetUrl, BRAND } from '../config/brand';
import { buildWhatsAppUrl, formatCOP } from '../utils/format';
import { useClinic } from '../context/ClinicContext';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

export const TreatmentDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { setBookingPrefill } = useClinic();

  const treatment = TREATMENTS.find((t) => t.slug === slug) ?? TREATMENTS[0];
  const doctor = DOCTORS.find((d) => d.id === treatment.doctorId) ?? DOCTORS[0];
  const relatedCase = CLINICAL_CASES.find((c) => c.id === treatment.relatedCaseId) ?? CLINICAL_CASES[0];

  const [openFaq, setOpenFaq] = useState<number>(0);
  const monthly = Math.round(treatment.priceFrom / treatment.defaultMonths);

  const handleBook = () => {
    setBookingPrefill({
      treatmentSlug: treatment.slug,
      doctorId: doctor.id,
    });
    navigate('/agendar');
  };

  const waUrl = buildWhatsAppUrl(
    `Hola ${BRAND.name}, quisiera información y disponibilidad para "${treatment.title}" con ${doctor.name}.`
  );

  return (
    <div className="bg-porcelain py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Ruta de navegación" className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] font-medium text-muted">
          <Link to="/" className="hover:text-pine">Inicio</Link>
          <span>/</span>
          <Link to="/tratamientos" className="hover:text-pine">Tratamientos</Link>
          <span>/</span>
          <span className="font-bold text-teal-hover">{treatment.shortTitle}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Main left column */}
          <div className="space-y-8 lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-line bg-mist shadow-clinical-sm">
              <img
                src={assetUrl(treatment.image)}
                alt={treatment.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-gold-border bg-gold-tint px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-text">
                  {treatment.categoryLabel}
                </span>
                <span className="rounded-full border border-teal-border bg-teal-tint px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-teal-hover">
                  Mínimamente invasivo
                </span>
                <span className="rounded-full bg-pine px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-light">
                  Garantía clínica
                </span>
              </div>
              <h1 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[42px]">
                {treatment.title}
              </h1>
              <p className="text-[15.5px] leading-relaxed text-muted">{treatment.description}</p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Clock, label: 'Duración total', value: treatment.sessions },
                { icon: ShieldCheck, label: 'Durabilidad', value: treatment.durability },
                { icon: Sparkles, label: 'Confort', value: treatment.comfort },
                { icon: Award, label: 'Material', value: treatment.material },
              ].map((spec) => (
                <div key={spec.label} className="rounded-2xl border border-line bg-white p-4 shadow-clinical-sm">
                  <spec.icon className="h-5 w-5 text-teal" />
                  <p className="mt-2 text-[11px] font-medium text-muted">{spec.label}</p>
                  <p className="mt-0.5 text-[14px] font-extrabold text-pine">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Protocol */}
            <section className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm md:p-8">
              <h2 className="font-display text-[24px] font-bold text-pine md:text-[26px]">
                Protocolo Clínico Paso a Paso
              </h2>
              <div className="space-y-4">
                {treatment.protocol.map((p) => (
                  <div key={p.step} className="flex gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-teal-border bg-teal-tint text-[12.5px] font-extrabold text-teal-hover">
                      {p.step}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-extrabold text-pine">{p.title}</h3>
                      <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">{p.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Related case */}
            <section className="overflow-hidden rounded-3xl border border-line bg-white shadow-clinical-sm">
              <BeforeAfterSlider
                beforeSrc={relatedCase.beforeImage}
                afterSrc={relatedCase.afterImage}
                alt={relatedCase.title}
              />
              <div className="p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-[20px] font-bold text-pine">
                    Caso relacionado: {relatedCase.title}
                  </h3>
                  <span className="rounded-full border border-gold-border bg-gold-tint px-3 py-0.5 text-[11px] font-extrabold uppercase text-gold-text">
                    {relatedCase.sessions}
                  </span>
                </div>
                <p className="mt-1.5 text-[13.5px] text-muted">{relatedCase.description}</p>
                <p className="mt-2 text-[12.5px] font-semibold italic text-pine">“{relatedCase.patientQuote}”</p>
              </div>
            </section>

            {/* FAQs Accordion */}
            <section className="space-y-3 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm md:p-8">
              <h2 className="mb-4 font-display text-[24px] font-bold text-pine">Preguntas Frecuentes</h2>
              {treatment.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="overflow-hidden rounded-2xl border border-line bg-porcelain">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14px] font-extrabold text-pine"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-teal transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="border-t border-line bg-white px-5 py-4 text-[13.5px] leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          </div>

          {/* Right Sticky Booking Card */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="space-y-5 rounded-3xl border-2 border-gold-border bg-white p-6 shadow-clinical">
              <span className="inline-flex rounded-full border border-gold-border bg-gold-tint px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-text">
                Financiación directa 0% interés
              </span>

              <div>
                <p className="text-[12px] font-medium text-muted">
                  Inversión estimada ({treatment.unitLabel})
                </p>
                <p className="mt-1 tabular-nums font-display text-[32px] font-bold leading-none text-pine">
                  {formatCOP(treatment.priceFrom)}
                </p>
                <p className="mt-1.5 tabular-nums text-[13px] font-bold text-teal-hover">
                  o {treatment.defaultMonths} cuotas de {formatCOP(monthly)} sin interés
                </p>
              </div>

              <div className="space-y-2.5 border-t border-line pt-4">
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-muted">
                  Incluye tu valoración inicial
                </p>
                {treatment.includes.map((inc) => (
                  <p key={inc} className="flex items-start gap-2 text-[13px] text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{inc}</span>
                  </p>
                ))}
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleBook}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3.5 text-[14px] font-bold text-white shadow-sm transition-colors hover:bg-teal-hover"
                >
                  <Calendar className="h-4 w-4" />
                  Agendar Valoración 3D
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-wa px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-wa-hover"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
                <Link
                  to="/planes"
                  className="block rounded-xl border border-line bg-porcelain py-2.5 text-center text-[12.5px] font-bold text-pine transition-colors hover:bg-mist"
                >
                  Simular cuotas personalizadas
                </Link>
              </div>

              {/* Assigned Doctor mini card */}
              <div className="flex items-center gap-3 rounded-2xl border border-line bg-porcelain p-3">
                <img
                  src={assetUrl(doctor.image)}
                  alt={doctor.name}
                  className="h-16 w-14 shrink-0 rounded-xl object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.09em] text-teal-hover">
                    Especialista titular
                  </p>
                  <p className="truncate text-[13.5px] font-extrabold text-pine">{doctor.name}</p>
                  <p className="text-[11px] text-muted">{doctor.experienceYears} años · {doctor.registry}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
