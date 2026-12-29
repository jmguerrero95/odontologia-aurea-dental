import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Search, SlidersHorizontal, X } from 'lucide-react';
import { TREATMENT_CATEGORIES, TREATMENTS, type TreatmentCategory } from '../data/treatments';
import { TreatmentCard } from '../components/TreatmentCard';

export const TreatmentsPage: React.FC = () => {
  const [category, setCategory] = useState<TreatmentCategory | 'todos'>('todos');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'destacados' | 'precio-asc' | 'precio-desc' | 'duracion'>('destacados');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = TREATMENTS.filter((t) => {
      const catOk = category === 'todos' || t.category === category;
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === 'precio-asc') return [...list].sort((a, b) => a.priceFrom - b.priceFrom);
    if (sortBy === 'precio-desc') return [...list].sort((a, b) => b.priceFrom - a.priceFrom);
    if (sortBy === 'duracion') return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes);
    return list;
  }, [category, query, sortBy]);

  return (
    <div className="bg-porcelain">
      <section className="bg-pine py-12 text-white pattern-grid-dark lg:py-16">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-gold-light">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Catálogo clínico 2026
            </span>
            <h1 className="font-display text-[36px] font-bold leading-tight text-white md:text-[46px]">
              Especialidades & Tratamientos
            </h1>
            <p className="text-[15.5px] text-[#C7D8D4]">
              Filtra por objetivo clínico y consulta duración estimada, nivel de confort e inversión con financiación
              directa 0% interés.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TREATMENT_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full border px-4 py-2 text-[12.5px] font-bold transition-colors ${
                    active
                      ? 'border-gold bg-gold text-pine'
                      : 'border-pine-mid bg-pine-soft text-white hover:border-gold/50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Search & sort toolbar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-clinical-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar tratamiento (ej. carillas, implantes, niños...)"
              className="w-full rounded-xl border border-line-strong bg-porcelain py-2.5 pl-10 pr-9 text-[13.5px] font-medium text-ink focus:border-teal focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted hover:text-pine"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[12.5px] font-semibold text-muted">
              {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
            </span>
            <label className="inline-flex items-center gap-2 text-[12.5px] font-bold text-pine">
              <SlidersHorizontal className="h-4 w-4 text-teal" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="rounded-xl border border-line-strong bg-porcelain px-3 py-2 text-[12.5px] font-bold text-pine focus:border-teal focus:outline-none"
              >
                <option value="destacados">Destacados</option>
                <option value="precio-asc">Menor inversión</option>
                <option value="precio-desc">Mayor inversión</option>
                <option value="duracion">Menor duración cita</option>
              </select>
            </label>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tr) => (
              <TreatmentCard key={tr.id} treatment={tr} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-white p-10 text-center">
            <p className="font-display text-[22px] font-bold text-pine">No encontramos ese tratamiento</p>
            <p className="mt-1 text-[14px] text-muted">Prueba con otra palabra clave o limpia los filtros.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('todos');
                setQuery('');
              }}
              className="mt-4 rounded-xl bg-teal px-5 py-2.5 text-[13px] font-bold text-white"
            >
              Ver todos los tratamientos
            </button>
          </div>
        )}

        {/* Guided Banner */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-teal-border bg-teal-tint p-6 md:flex-row md:items-center md:p-8">
          <div className="max-w-2xl space-y-1.5">
            <h2 className="font-display text-[24px] font-bold text-pine">
              ¿No sabes qué tratamiento necesitas exactamente?
            </h2>
            <p className="text-[14px] leading-relaxed text-muted">
              Agenda una valoración diagnóstica con Escáner 3D iTero + plan escrito transparente por{' '}
              <strong className="text-pine">$ 120.000 COP</strong> (100% abonables a tu tratamiento).
            </p>
          </div>
          <Link
            to="/agendar"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal px-6 py-3.5 text-[13.5px] font-bold text-white shadow-sm hover:bg-teal-hover"
          >
            <Calendar className="h-4 w-4" />
            Agendar Valoración 3D
          </Link>
        </div>
      </section>
    </div>
  );
};
