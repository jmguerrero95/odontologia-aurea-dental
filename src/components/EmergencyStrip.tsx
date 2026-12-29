import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Plus } from 'lucide-react';
import { BRAND } from '../config/brand';

export const EmergencyStrip: React.FC = () => {
  return (
    <section
      aria-label="Urgencias odontológicas 24 horas"
      className="flex flex-col gap-5 rounded-2xl border border-danger-border bg-danger-tint p-6 shadow-clinical-sm md:flex-row md:items-center md:justify-between md:p-8"
    >
      <div className="flex items-start gap-4 md:items-center">
        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-danger text-white shadow-sm">
          <Plus className="h-6 w-6 stroke-[2.8]" />
        </span>
        <div>
          <h3 className="font-display text-[20px] font-bold leading-snug text-pine md:text-[23px]">
            ¿Tienes dolor agudo, fractura o una urgencia hoy?
          </h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[#6E3028]">
            Atención prioritaria garantizada en menos de 2 horas · Línea directa 24/7 con especialista de guardia en {BRAND.zone}.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
        <a
          href={`tel:${BRAND.emergencyHref}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-danger px-5 py-3 text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-danger-hover"
        >
          <Phone className="h-4 w-4" />
          Llamar {BRAND.emergencyDisplay.replace('+57 ', '')}
        </a>
        <Link
          to="/urgencias"
          className="inline-flex items-center justify-center rounded-xl border border-danger-border bg-white px-5 py-3 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
        >
          Triaje Online
        </Link>
      </div>
    </section>
  );
};
