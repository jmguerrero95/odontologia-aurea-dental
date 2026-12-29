import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { CLINICAL_CASES, type ClinicalCase } from '../data/cases';
import { REVIEWS } from '../data/reviews';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SmileSelfieSimulator } from '../components/SmileSelfieSimulator';

const CASE_FILTERS: { id: ClinicalCase['category'] | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos los casos' },
  { id: 'carillas', label: 'Carillas E-Max' },
  { id: 'restauracion', label: 'Restauración Estética' },
  { id: 'blanqueamiento', label: 'Aclaramiento' },
  { id: 'implantes', label: 'Implantes' },
];

export const CasesPage: React.FC = () => {
  const [filter, setFilter] = useState<ClinicalCase['category'] | 'todos'>('todos');

  const visible = filter === 'todos' ? CLINICAL_CASES : CLINICAL_CASES.filter((c) => c.category === filter);
  const featured = visible[0];
  const rest = visible.slice(1);

  return (
    <div className="bg-porcelain">
      <section className="bg-pine py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-light">
              <span className="h-[1px] w-5 bg-gold" />
              Galería comparativa
            </span>
            <h1 className="font-display text-[36px] font-bold leading-tight text-white md:text-[46px]">
              Casos clínicos: antes y después
            </h1>
            <p className="text-[15.5px] text-[#C7D8D4]">
              Arrastra la barra divisoria para comparar cambios de forma, tono y proporción dental. Las fotografías
              mostradas en esta demo son ilustrativas de portafolio.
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
        {featured && (
          <div className="space-y-7">
            {/* Featured asymmetric case */}
            <article className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-gold-border bg-white shadow-clinical-sm lg:grid-cols-12">
              <div className="lg:col-span-7">
                <BeforeAfterSlider
                  beforeSrc={featured.beforeImage}
                  afterSrc={featured.afterImage}
                  alt={featured.title}
                />
              </div>
              <div className="space-y-3.5 p-6 lg:col-span-5 lg:p-8">
                <span className="inline-flex rounded-full border border-gold-border bg-gold-tint px-3 py-1 text-[10.5px] font-bold uppercase text-gold-text">
                  {featured.sessions} · {featured.shade}
                </span>
                <h2 className="font-display text-[26px] font-bold leading-tight text-pine">{featured.title}</h2>
                <p className="text-[13.5px] leading-relaxed text-muted">{featured.description}</p>
                <p className="border-l-2 border-gold pl-4 text-[13px] italic text-ink">
                  “{featured.patientQuote}”
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[12.5px]">
                  <span className="font-bold text-teal-hover">{featured.doctorName}</span>
                  <span className="text-muted">Técnica: {featured.technique}</span>
                </div>
              </div>
            </article>

            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((c) => (
                  <article key={c.id} className="overflow-hidden rounded-3xl border border-line bg-white shadow-clinical-sm">
                    <BeforeAfterSlider beforeSrc={c.beforeImage} afterSrc={c.afterImage} alt={c.title} />
                    <div className="space-y-2.5 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-[19px] font-bold text-pine">{c.title}</h3>
                        <span className="rounded-full border border-gold-border bg-gold-tint px-2.5 py-0.5 text-[10px] font-bold uppercase text-gold-text">
                          {c.sessions}
                        </span>
                      </div>
                      <p className="text-[13px] leading-relaxed text-muted">{c.description}</p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[12px]">
                        <span className="font-bold text-teal-hover">{c.doctorName}</span>
                        <span className="text-muted">{c.shade}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        <p className="text-center text-[11.5px] text-subtle">
          Nota: las fotografías de antes y después de este portafolio son imágenes de demostración y no corresponden a historias clínicas reales.
        </p>

        {/* REAL CANVAS SELFIE SIMULATOR */}
        <SmileSelfieSimulator />

        {/* Patient stories */}
        <div className="space-y-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-hover">
                Testimonios ilustrativos
              </span>
              <h2 className="mt-1 font-display text-[30px] font-bold text-pine">
                Más historias de pacientes
              </h2>
            </div>
            <Link
              to="/agendar"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-teal-hover hover:text-pine"
            >
              Agenda tu valoración
              <ArrowRight className="h-4 w-4" />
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
                <div className="mt-4 flex items-center gap-3 border-t border-line pt-3.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-border bg-porcelain font-display text-[12px] font-bold text-pine">
                    {rev.initials}
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-pine">{rev.name}</p>
                    <p className="text-[11.5px] text-muted">{rev.treatment} · {rev.date}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
