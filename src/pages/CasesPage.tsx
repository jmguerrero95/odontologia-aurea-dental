import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { CLINICAL_CASES, type ClinicalCase } from '../data/cases';
import { REVIEWS } from '../data/reviews';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SmileSelfieSimulator } from '../components/SmileSelfieSimulator';

const CASE_FILTERS: { id: ClinicalCase['category'] | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos los casos' },
  { id: 'carillas', label: 'Carillas E-Max' },
  { id: 'ortodoncia', label: 'Ortodoncia Invisible' },
  { id: 'blanqueamiento', label: 'Blanqueamiento' },
  { id: 'implantes', label: 'Implantes' },
];

export const CasesPage: React.FC = () => {
  const [filter, setFilter] = useState<ClinicalCase['category'] | 'todos'>('todos');

  const visible = filter === 'todos' ? CLINICAL_CASES : CLINICAL_CASES.filter((c) => c.category === filter);

  return (
    <div className="bg-porcelain">
      <section className="bg-pine py-12 text-white pattern-grid-dark lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold-light">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Galería clínica verificada
            </span>
            <h1 className="font-display text-[36px] font-bold leading-tight text-white md:text-[46px]">
              Casos reales: antes y después
            </h1>
            <p className="text-[15.5px] text-[#C7D8D4]">
              Transformaciones documentadas con fotografía clínica estandarizada y consentimiento expreso. Arrastra el
              deslizador en cada tarjeta para comparar.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CASE_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full border px-4 py-2 text-[12.5px] font-bold transition-colors ${
                  filter === f.id
                    ? 'border-gold bg-gold text-pine'
                    : 'border-pine-mid bg-pine-soft text-white hover:border-gold/50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {visible.map((c) => (
            <article key={c.id} className="overflow-hidden rounded-3xl border border-line bg-white shadow-clinical-sm">
              <BeforeAfterSlider beforeSrc={c.beforeImage} afterSrc={c.afterImage} alt={c.title} />
              <div className="space-y-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-[22px] font-bold text-pine">{c.title}</h2>
                  <span className="rounded-full border border-gold-border bg-gold-tint px-3 py-1 text-[10.5px] font-extrabold uppercase text-gold-text">
                    {c.sessions} · {c.shade}
                  </span>
                </div>
                <p className="text-[13.5px] leading-relaxed text-muted">{c.description}</p>
                <p className="rounded-xl border border-line bg-porcelain px-3.5 py-2.5 text-[12.5px] font-medium italic text-ink">
                  “{c.patientQuote}”
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12.5px]">
                  <span className="font-bold text-teal-hover">{c.doctorName}</span>
                  <span className="text-muted">Técnica: {c.technique}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* REAL CANVAS SELFIE SIMULATOR */}
        <SmileSelfieSimulator />

        {/* More verified patient reviews */}
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-hover">
                Voces reales
              </span>
              <h2 className="mt-1 font-display text-[30px] font-bold text-pine">
                Más historias de nuestros pacientes
              </h2>
            </div>
            <Link to="/agendar" className="text-[13.5px] font-extrabold text-teal-hover hover:text-pine">
              Agenda tu valoración →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {REVIEWS.slice(3, 6).map((rev) => (
              <article key={rev.id} className="rounded-2xl border border-line bg-white p-6 shadow-clinical-sm">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink">“{rev.quote}”</p>
                <p className="mt-4 text-[13px] font-extrabold text-pine">{rev.name}</p>
                <p className="text-[11.5px] text-muted">{rev.treatment} · {rev.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
