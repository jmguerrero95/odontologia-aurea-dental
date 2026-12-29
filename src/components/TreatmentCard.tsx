import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { assetUrl } from '../config/brand';
import { formatCOP } from '../utils/format';
import type { Treatment } from '../data/treatments';

const badgeStyles: Record<Treatment['badgeVariant'], string> = {
  gold: 'bg-gold-tint text-gold-text border-gold-border',
  pine: 'bg-pine text-gold-light border-pine',
  teal: 'bg-teal-tint text-teal-hover border-teal-border',
  wa: 'bg-wa-tint text-wa-hover border-wa-border',
};

export const TreatmentCard: React.FC<{ treatment: Treatment }> = ({ treatment }) => {
  const monthly = Math.round(treatment.priceFrom / treatment.defaultMonths);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-clinical-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-border hover:shadow-clinical">
      <Link to={`/tratamientos/${treatment.slug}`} className="relative block aspect-[16/10] w-full overflow-hidden bg-mist">
        <img
          src={assetUrl(treatment.image)}
          alt={treatment.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute left-3.5 top-3.5 inline-flex items-center rounded-full border px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.07em] shadow-sm ${badgeStyles[treatment.badgeVariant]}`}
        >
          {treatment.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link to={`/tratamientos/${treatment.slug}`}>
          <h3 className="font-display text-[20px] font-bold leading-snug text-pine transition-colors group-hover:text-teal">
            {treatment.shortTitle}
          </h3>
        </Link>
        <p className="text-[13px] leading-relaxed text-muted">{treatment.summary}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5 text-[12px] font-semibold">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Clock className="h-3.5 w-3.5 text-teal" />
            {treatment.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 text-gold-text">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-text" />
            {treatment.comfort}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
          <div className="min-w-0">
            <p className="tabular-nums text-[15.5px] font-extrabold text-pine">
              Desde {formatCOP(treatment.priceFrom)}
            </p>
            <p className="tabular-nums text-[11.5px] font-medium text-teal-hover">
              {treatment.defaultMonths} cuotas de {formatCOP(monthly)}
            </p>
          </div>
          <Link
            to={`/tratamientos/${treatment.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-teal-border bg-teal-tint px-3.5 py-2 text-[12.5px] font-bold text-teal-hover transition-colors hover:bg-teal hover:text-white"
          >
            Ver detalle
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
