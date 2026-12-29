import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  Camera,
  ScanLine,
  Sparkles,
  Star,
  User,
} from 'lucide-react';
import { assetUrl, BRAND } from '../config/brand';
import { TREATMENTS } from '../data/treatments';
import { DOCTORS } from '../data/doctors';
import { CLINICAL_CASES } from '../data/cases';
import { REVIEWS } from '../data/reviews';
import { getNextBusinessDays } from '../utils/format';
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
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-border bg-teal-tint px-3.5 py-1.5 text-[11.5px] font-bold text-teal-hover">
              <Sparkles className="h-3.5 w-3.5" />
              Tecnología iTero 5D · Clínica Boutique {BRAND.zone}
            </span>

            <h1 className="font-display text-[40px] font-bold leading-[1.04] tracking-[-0.02em] text-pine sm:text-[52px] lg:text-[60px]">
              Tu sonrisa,
              <br />
              diseñada con
              <br />
              <em className="font-medium italic text-teal">precisión digital.</em>
            </h1>

            <p className="max-w-xl text-[16px] leading-relaxed text-muted md:text-[17px]">
              Odontología estética, implantología guiada por tomografía 3D y ortodoncia invisible bajo protocolos
              mínimamente invasivos y libres de ansiedad. Previsualiza tu resultado antes de iniciar.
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
                Ver Antes y Después
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-3 sm:max-w-md sm:gap-6">
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">
                  {BRAND.rating}/5
                </p>
                <p className="text-[11.5px] font-medium text-muted">{BRAND.reviewCount}+ reseñas Google</p>
              </div>
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">
                  {BRAND.patientsCount}
                </p>
                <p className="text-[11.5px] font-medium text-muted">Sonrisas tratadas</p>
              </div>
              <div>
                <p className="font-display text-[22px] font-bold text-pine sm:text-[26px]">0% int.</p>
                <p className="text-[11.5px] font-medium text-muted">Hasta 24 cuotas</p>
              </div>
            </div>
          </div>

          {/* Hero editorial visual */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[26px] border-2 border-gold-border bg-mist shadow-clinical lg:max-w-none">
              <picture>
                <source media="(max-width: 1023px)" srcSet={assetUrl('images/hero_smile_mob.jpg')} />
                <img
                  src={assetUrl('images/hero_smile_desk.jpg')}
                  alt="Paciente con sonrisa natural diseñada digitalmente en Aurea Dental"
                  className="aspect-[14/10] w-full object-cover lg:aspect-[5/5.7]"
                />
              </picture>
            </div>

            {/* Floating Google Rating badge */}
            <div className="absolute -left-2 top-5 hidden items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-clinical sm:flex lg:-left-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-tint text-gold-text">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[13px] font-extrabold text-pine">{BRAND.rating} / 5.0 en Google</p>
                <p className="text-[11px] font-medium text-muted">Clínica Top Estética 2026</p>
              </div>
            </div>

            {/* Floating 3D Scan badge */}
            <div className="absolute -left-2 bottom-6 hidden items-center gap-3 rounded-2xl border border-gold bg-pine px-4 py-3 text-white shadow-clinical sm:flex lg:-left-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pine-soft text-gold-light">
                <ScanLine className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[13px] font-extrabold text-white">Escaneo 3D sin moldes</p>
                <p className="text-[11px] text-gold-light">Simula tu sonrisa en 15 min</p>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Quick Booking Bar */}
        <form
          onSubmit={handleQuickBook}
          className="mt-10 grid grid-cols-1 items-end gap-4 rounded-2xl border border-line bg-white p-5 shadow-clinical md:grid-cols-2 lg:grid-cols-4 lg:p-6"
        >
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-teal" />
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
            Ver Horarios Disponibles
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </section>

      {/* TRUST & TECH STRIP */}
      <div className="border-y border-line bg-mist">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5 sm:px-6 lg:px-8">
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-muted">
            Convenios & tecnología certificada
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {BRAND.partners.map((partner) => (
              <span
                key={partner}
                className={`text-[14px] font-bold text-pine ${partner.includes('®') ? 'font-display' : ''}`}
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* SYMPTOM TRIAGE */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Triaje guiado interactivo
            </span>
            <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
              ¿Qué te gustaría mejorar hoy?
            </h2>
            <p className="text-[15px] text-muted">
              Selecciona tu inquietud principal y te guiamos directamente al protocolo y especialista ideal.
            </p>
          </div>
          <SymptomTriage />
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                Especialidades clínicas
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Tratamientos de precisión & estética
              </h2>
              <p className="text-[15px] text-muted">
                Cada protocolo combina diagnóstico 3D, biomateriales suizos/alemanes y precios transparentes.
              </p>
            </div>
            <Link
              to="/tratamientos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Ver todos ({TREATMENTS.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.slice(0, 6).map((tr) => (
              <TreatmentCard key={tr.id} treatment={tr} />
            ))}
          </div>
        </div>
      </section>

      {/* IMMERSIVE DARK DSD BAND */}
      <section className="bg-pine py-16 text-white pattern-grid-dark lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold-light">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Diseño de Sonrisa Digital (DSD)
            </span>
            <h2 className="font-display text-[32px] font-bold leading-tight text-white md:text-[40px]">
              Prueba tu nueva sonrisa antes de tocar un solo diente
            </h2>
            <p className="text-[15px] text-[#C7D8D4]">
              Nuestro flujo digital 100% guiado elimina la incertidumbre y te permite aprobar forma, proporción y
              naturalidad en vivo.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              {[
                {
                  num: '01',
                  title: 'Escaneo Intraoral iTero 5D (10 min)',
                  desc: 'Capturamos tu boca en alta definición 3D sin pastas incómodas ni náuseas.',
                },
                {
                  num: '02',
                  title: 'Simulación Facial & Mock-up en Vivo',
                  desc: 'Diseñamos la proporción áurea según tu rostro y colocamos un prototipo removible para que te veas al espejo.',
                },
                {
                  num: '03',
                  title: 'Ejecución Mínimamente Invasiva',
                  desc: 'Porcelanas E-Max o alineadores fabricados por fresado CAD/CAM con ajuste micrométrico de 20 micras.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="flex gap-4 rounded-2xl border border-pine-mid bg-pine-soft/90 p-5 transition-colors hover:border-gold/60"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold font-display text-[17px] font-bold text-pine">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-[15.5px] font-extrabold text-white">{step.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#C7D8D4]">{step.desc}</p>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <Link
                  to="/casos"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-[14px] font-extrabold text-pine transition-colors hover:bg-gold-light"
                >
                  <Camera className="h-4 w-4" />
                  Probar Simulador DSD con tu Selfie
                </Link>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-gold/70 shadow-2xl">
                <img
                  src={assetUrl('images/tech_scanner.jpg')}
                  alt="Escáner intraoral 3D iTero Element 5D en pantalla clínica"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="text-gold-light">Diagnóstico digital en tiempo real · Suite 2 {BRAND.zone}</span>
                <span className="rounded-full bg-gold-tint px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] text-gold-text">
                  Precisión 20 micras
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER SHOWCASE */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                Resultados comprobados
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Casos reales: antes y después
              </h2>
              <p className="text-[15px] text-muted">
                Desliza la línea divisoria para comparar cambios de tono, proporción dental y armonía gingival.
              </p>
            </div>
            <Link
              to="/casos"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-porcelain px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Explorar galería completa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {CLINICAL_CASES.slice(0, 2).map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-line bg-white shadow-clinical-sm"
              >
                <BeforeAfterSlider
                  beforeSrc={item.beforeImage}
                  afterSrc={item.afterImage}
                  alt={item.title}
                />
                <div className="space-y-2.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[20px] font-bold text-pine">{item.title}</h3>
                    <span className="rounded-full border border-gold-border bg-gold-tint px-3 py-0.5 text-[11px] font-extrabold uppercase text-gold-text">
                      {item.sessions}
                    </span>
                  </div>
                  <p className="text-[13px] text-muted">{item.description}</p>
                  <div className="flex items-center justify-between pt-1 text-[12.5px]">
                    <span className="font-bold text-teal-hover">{item.doctorName}</span>
                    <Link to="/casos" className="inline-flex items-center gap-1 font-extrabold text-pine hover:text-teal">
                      Ver caso clínico
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SPECIALISTS */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[2px] w-5 rounded-full bg-gold" />
                Cuerpo médico certificado
              </span>
              <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
                Especialistas dedicados a tu confianza
              </h2>
              <p className="text-[15px] text-muted">
                Equipo interdisciplinario con registro RETHUS vigente, maestrías internacionales y enfoque humano.
              </p>
            </div>
            <Link
              to="/equipo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-line-strong bg-white px-5 py-2.5 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Conocer clínica & tech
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
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Pacientes verificados
            </span>
            <h2 className="font-display text-[32px] font-bold leading-tight text-pine md:text-[38px]">
              {BRAND.rating}/5 en más de {BRAND.reviewCount} reseñas reales
            </h2>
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
                  <span className="rounded-full border border-teal-border bg-teal-tint px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-teal-hover">
                    Google Verificado
                  </span>
                </div>
                <p className="flex-1 text-[14px] leading-relaxed text-ink">“{rev.quote}”</p>
                <div className="flex items-center gap-3 pt-1">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-pine text-[12.5px] font-extrabold text-gold-light">
                    {rev.initials}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-extrabold text-pine">{rev.name}</p>
                    <p className="text-[11.5px] text-muted">
                      {rev.treatment} · {rev.date}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Care Club Teaser */}
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-gold bg-pine p-7 text-white shadow-gold-glow pattern-grid-dark lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex rounded-full border border-gold-light/40 bg-gold/20 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-gold-light">
                Membresía anual · Aurea Care Club
              </span>
              <h3 className="font-display text-[26px] font-bold leading-snug text-white md:text-[32px]">
                Cuida tu sonrisa todo el año desde $ 89.000 / mes
              </h3>
              <p className="text-[14px] leading-relaxed text-[#C7D8D4]">
                Incluye 2 limpiezas ultrasonido AirFlow®, radiografías digitales, urgencias ilimitadas y hasta 20% de
                descuento en estética e implantes.
              </p>
            </div>
            <Link
              to="/planes"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-[14px] font-extrabold text-pine transition-colors hover:bg-gold-light"
            >
              Ver Planes y Calculadora
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <EmergencyStrip />
        </div>
      </section>
    </div>
  );
};
