import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Camera,
  Stethoscope,
  Star,
  User,
} from 'lucide-react';
import { assetUrl, BRAND } from '../config/brand';
import { TREATMENTS } from '../data/treatments';
import { DOCTORS } from '../data/doctors';
import { CLINICAL_CASES } from '../data/cases';
import { REVIEWS } from '../data/reviews';
import { formatCOPNbsp, getNextBusinessDays } from '../utils/format';
import { useClinic } from '../context/ClinicContext';
import { SymptomTriage } from '../components/SymptomTriage';
import { TreatmentCard } from '../components/TreatmentCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { DoctorCard } from '../components/DoctorCard';
import { EmergencyStrip } from '../components/EmergencyStrip';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { setBookingPrefill } = useClinic();
  const nextDays = getNextBusinessDays(8, true);

  const [quickTreatment, setQuickTreatment] = useState(TREATMENTS[0].slug);
  const [quickDoctor, setQuickDoctor] = useState('');
  const [quickDate, setQuickDate] = useState(nextDays[0] ?? '');

  const featuredTreatment = TREATMENTS[0];
  const secondaryTreatments = TREATMENTS.slice(1, 5);
  const primaryCase = CLINICAL_CASES[0];

  const handleQuickBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingPrefill({
      treatmentSlug: quickTreatment,
      doctorId: quickDoctor || undefined,
      dateISO: quickDate || undefined,
    });
    navigate('/agendar');
  };

  return (
    <div className="bg-porcelain">
      {/* HERO EDITORIAL SPLIT */}
      <section className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 md:pt-12 lg:px-8 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              {BRAND.zone} · Odontología estética e implantología
            </p>

            <h1 className="font-display text-[40px] font-bold leading-[1.06] tracking-[-0.02em] text-pine sm:text-[52px] lg:text-[58px]">
              Odontología clínica y estética con planificación digital.
            </h1>

            <p className="max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
              Diagnóstico con escáner intraoral 3D, rehabilitación conservadora e implantología guiada por tomografía.
              Revisamos cada paso contigo antes de iniciar cualquier tratamiento.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/agendar"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-[14.5px] font-bold text-white shadow-clinical-sm transition-all hover:bg-teal-hover"
              >
                <Calendar className="h-4 w-4" />
                Agendar Valoración 3D
              </Link>
              <Link
                to="/casos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line-strong bg-white px-6 py-3.5 text-[14.5px] font-bold text-pine transition-colors hover:bg-mist"
              >
                Ver casos clínicos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-line pt-5 sm:max-w-lg sm:gap-6">
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">
                  {BRAND.yearsTrajectory}
                </p>
                <p className="text-[11.5px] font-medium text-muted">de trayectoria clínica</p>
              </div>
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">
                  {BRAND.rating} / 5
                </p>
                <p className="text-[11.5px] font-medium text-muted">
                  {BRAND.reviewCount} reseñas · demo
                </p>
              </div>
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">0% int.</p>
                <p className="text-[11.5px] font-medium text-muted">hasta 24 cuotas</p>
              </div>
            </div>
          </div>

          {/* Clean editorial hero photograph (no floating cards over the face) */}
          <figure className="space-y-2.5 lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-[22px] border border-gold-border bg-mist shadow-clinical lg:max-w-none">
              <picture>
                <source media="(max-width: 1023px)" srcSet={assetUrl('images/hero_smile_mob.jpg')} />
                <img
                  src={assetUrl('images/hero_smile_desk.jpg')}
                  alt="Paciente en valoración clínica de sonrisa en Aurea Dental"
                  className="aspect-[14/10] w-full object-cover object-[50%_20%] lg:aspect-[5/5.4]"
                />
              </picture>
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-1 text-[11.5px] text-muted">
              <span>Suite de valoración y diseño digital · {BRAND.addressShort}</span>
              <span className="shrink-0 font-semibold text-teal-hover">Escaneo 3D</span>
            </figcaption>
          </figure>
        </div>

        {/* Inline Quick Booking Bar */}
        <form
          onSubmit={handleQuickBook}
          className="mt-10 grid grid-cols-1 items-end gap-4 rounded-2xl border border-line bg-white p-5 shadow-clinical-sm md:grid-cols-2 lg:grid-cols-4 lg:p-6"
        >
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <Stethoscope className="h-3.5 w-3.5 text-teal" />
              ¿Qué tratamiento buscas?
            </span>
            <select
              value={quickTreatment}
              onChange={(e) => setQuickTreatment(e.target.value)}
              className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-semibold text-ink focus:border-teal focus:bg-white focus:outline-none"
            >
              {TREATMENTS.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.shortTitle}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <User className="h-3.5 w-3.5 text-teal" />
              Especialista preferido
            </span>
            <select
              value={quickDoctor}
              onChange={(e) => setQuickDoctor(e.target.value)}
              className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-semibold text-ink focus:border-teal focus:bg-white focus:outline-none"
            >
              <option value="">Cualquier especialista disponible</option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.shortRole})
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <Calendar className="h-3.5 w-3.5 text-teal" />
              Fecha estimada
            </span>
            <input
              type="date"
              value={quickDate}
              min={nextDays[0]}
              onChange={(e) => setQuickDate(e.target.value)}
              className="w-full rounded-xl border border-line-strong bg-porcelain px-3.5 py-2.5 text-[13.5px] font-semibold text-ink focus:border-teal focus:bg-white focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-pine px-5 text-[13.5px] font-bold text-white transition-colors hover:bg-pine-soft"
          >
            Ver horarios disponibles
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>

      {/* EDITORIAL MONOCHROME PARTNER & TECH STRIP */}
      <div className="border-y border-line bg-mist/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <span className="shrink-0 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
            Equipos y convenios
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:gap-x-0">
            {BRAND.partners.map((partner, idx) => (
              <li key={partner} className="flex items-center">
                {idx > 0 && (
                  <span
                    className="mx-4 hidden h-3.5 w-[1px] bg-line-strong lg:inline-block"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`text-[13px] font-semibold uppercase tracking-[0.12em] text-pine/65 ${
                    idx < 4 ? 'font-display tracking-[0.06em] normal-case text-[15px]' : ''
                  }`}
                >
                  {partner}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* SYMPTOM TRIAGE */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
              <span className="h-[1px] w-5 bg-gold" />
              Orientación inicial
            </span>
            <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
              ¿Qué te gustaría mejorar hoy?
            </h2>
            <p className="text-[15px] text-muted">
              Selecciona tu motivo principal y te orientamos al protocolo y especialista indicado.
            </p>
          </div>
          <SymptomTriage />
        </div>
      </section>

      {/* ASYMMETRIC TREATMENTS SHOWCASE */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[1px] w-5 bg-gold" />
                Especialidades clínicas
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Tratamientos de precisión y estética
              </h2>
              <p className="text-[15px] text-muted">
                Protocolos respaldados por imagen 3D, biomateriales certificados y presupuestos claros por escrito.
              </p>
            </div>
            <Link
              to="/tratamientos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Ver las {TREATMENTS.length} especialidades
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Featured horizontal asymmetric card */}
          <article className="mb-7 grid grid-cols-1 overflow-hidden rounded-3xl border border-gold-border bg-white shadow-clinical-sm lg:grid-cols-12">
            <div className="bg-mist lg:col-span-7">
              <img
                src={assetUrl(featuredTreatment.image)}
                alt={featuredTreatment.title}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80 lg:h-full"
              />
            </div>
            <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-gold-text">
                    Especialidad destacada
                  </span>
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  <span className="text-[11px] font-semibold text-teal-hover">
                    {featuredTreatment.categoryLabel}
                  </span>
                </div>
                <h3 className="font-display text-[26px] font-bold leading-tight text-pine sm:text-[30px]">
                  {featuredTreatment.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-muted">{featuredTreatment.summary}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-1 text-[12.5px] text-ink">
                  <span>Duración: <strong>{featuredTreatment.sessions}</strong></span>
                  <span>Confort: <strong>{featuredTreatment.comfort}</strong></span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
                <div>
                  <p className="text-[11px] text-muted">Desde ({featuredTreatment.unitLabel})</p>
                  <p className="whitespace-nowrap tabular-nums font-display text-[24px] font-bold text-pine">
                    {formatCOPNbsp(featuredTreatment.priceFrom)}
                  </p>
                </div>
                <Link
                  to={`/tratamientos/${featuredTreatment.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-pine px-5 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-pine-soft"
                >
                  Ver protocolo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* 2x2 grid for secondary treatments */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryTreatments.map((tr) => (
              <TreatmentCard key={tr.id} treatment={tr} />
            ))}
          </div>
        </div>
      </section>

      {/* IMMERSIVE DARK DSD BAND */}
      <section className="bg-pine py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-light">
              <span className="h-[1px] w-5 bg-gold" />
              Diseño de Sonrisa Digital (DSD)
            </span>
            <h2 className="font-display text-[32px] font-bold leading-tight text-white md:text-[40px]">
              Revisa tu plan en pantalla y en espejo antes de iniciar
            </h2>
            <p className="text-[15px] text-[#C7D8D4]">
              Trabajamos con flujo digital para que entiendas proporciones, tiempos y alternativas de forma transparente.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {[
                {
                  num: '01',
                  title: 'Escaneo intraoral iTero 5D',
                  desc: 'Registro óptico en alta resolución sin necesidad de pastas ni cubetas tradicionales.',
                },
                {
                  num: '02',
                  title: 'Simulación facial y prueba mock-up',
                  desc: 'Previsualizamos forma y proporción según tu rostro mediante un prototipo removible.',
                },
                {
                  num: '03',
                  title: 'Ejecución conservadora CAD/CAM',
                  desc: 'Restauraciones E-Max o alineadores fabricados con ajuste digital de precisión.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex gap-4 rounded-2xl border border-pine-mid bg-pine-soft/90 p-5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold font-display text-[16px] font-bold text-pine">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#C7D8D4]">{step.desc}</p>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <Link
                  to="/casos"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-[14px] font-bold text-pine transition-colors hover:bg-gold-light"
                >
                  <Camera className="h-4 w-4" />
                  Probar simulador de tono con tu foto
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-gold/60 shadow-2xl">
                <img
                  src={assetUrl('images/tech_scanner.jpg')}
                  alt="Revisión de radiografía y tomografía dental digital en monitor"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                <span className="text-gold-light">Diagnóstico digital en consultorio · {BRAND.zone}</span>
                <span className="text-[#C7D8D4]">Flujo CAD/CAM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER ASYMMETRIC SHOWCASE */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[1px] w-5 bg-gold" />
                Galería comparativa
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Comparativa antes y después
              </h2>
              <p className="text-[15px] text-muted">
                Desliza el control central para explorar la armonía dental y gingival documentada en cada protocolo.
              </p>
            </div>
            <Link
              to="/casos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-porcelain px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Ver galería completa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <article className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-line bg-porcelain shadow-clinical-sm lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BeforeAfterSlider
                beforeSrc={primaryCase.beforeImage}
                afterSrc={primaryCase.afterImage}
                alt={primaryCase.title}
              />
            </div>
            <div className="space-y-4 p-6 lg:col-span-5 lg:p-8">
              <span className="inline-flex rounded-full border border-gold-border bg-gold-tint px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-gold-text">
                {primaryCase.sessions} · {primaryCase.shade}
              </span>
              <h3 className="font-display text-[26px] font-bold leading-tight text-pine">
                {primaryCase.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-muted">{primaryCase.description}</p>
              <blockquote className="border-l-2 border-gold pl-4 text-[13.5px] italic text-ink">
                “{primaryCase.patientQuote}”
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-[12.5px]">
                <span className="font-bold text-teal-hover">{primaryCase.doctorName}</span>
                <Link to="/casos" className="inline-flex items-center gap-1 font-bold text-pine hover:text-teal">
                  Explorar más casos
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <p className="text-[11px] text-subtle">
                Imágenes ilustrativas de demostración. Los resultados varían según el diagnóstico clínico individual.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* SPECIALISTS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[1px] w-5 bg-gold" />
                Cuerpo clínico
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Especialistas a cargo de tu caso
              </h2>
              <p className="text-[15px] text-muted">
                Equipo interdisciplinario enfocado en odontología conservadora, estética y atención cercana.
              </p>
            </div>
            <Link
              to="/equipo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Conocer equipo y sede
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DOCTORS.map((doc) => (
              <DoctorCard
                key={doc.id}
                doctor={doc}
                onSelectProfile={() => navigate('/equipo')}
                onBookDoctor={(d) => {
                  setBookingPrefill({ doctorId: d.id });
                  navigate('/agendar');
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS + CARE CLUB + EMERGENCY */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[1px] w-5 bg-gold" />
                Experiencias de pacientes
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Lo que destacan quienes nos visitan
              </h2>
            </div>
            <p className="text-[12px] text-muted">
              Calificación {BRAND.rating} / 5 · {BRAND.ratingNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-clinical-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${rev.rating} de 5 estrellas`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-subtle">
                    Testimonio ilustrativo
                  </span>
                </div>
                <p className="flex-1 text-[14px] leading-relaxed text-ink">“{rev.quote}”</p>
                <div className="flex items-center gap-3 border-t border-line pt-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-border bg-porcelain font-display text-[13px] font-bold text-pine">
                    {rev.initials}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-bold text-pine">{rev.name}</p>
                    <p className="text-[11.5px] text-muted">
                      {rev.treatment} · {rev.date}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Care Club Teaser */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold bg-pine p-7 text-white shadow-clinical lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex text-[10.5px] font-bold uppercase tracking-[0.16em] text-gold-light">
                Membresía anual · Aurea Care Club
              </span>
              <h3 className="font-display text-[26px] font-bold leading-snug text-white md:text-[32px]">
                Cuida tu sonrisa todo el año{' '}
                <span className="whitespace-nowrap">desde $&nbsp;89.000&nbsp;/&nbsp;mes</span>
              </h3>
              <p className="text-[14px] leading-relaxed text-[#C7D8D4]">
                Incluye 2 limpiezas AirFlow, radiografías de control, prioridad en urgencias y hasta 20% de descuento en
                estética e implantes con el plan Estética Plus.
              </p>
            </div>
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-[14px] font-bold text-pine transition-colors hover:bg-gold-light"
            >
              Ver planes y calculadora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <EmergencyStrip />
        </div>
      </section>
    </div>
  );
};
