import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Baby,
  Calendar,
  Heart,
  SlidersHorizontal,
  Sparkles,
  Smile,
} from 'lucide-react';
import { SYMPTOMS, type SymptomOption } from '../data/symptoms';
import { useClinic } from '../context/ClinicContext';

const IconMap = {
  sparkle: Sparkles,
  sliders: SlidersHorizontal,
  tooth: Smile,
  emergency: AlertCircle,
  heart: Heart,
  baby: Baby,
} as const;

export const SymptomTriage: React.FC = () => {
  const [selected, setSelected] = useState<SymptomOption>(SYMPTOMS[1]);
  const navigate = useNavigate();
  const { setBookingPrefill } = useClinic();

  const handleBookRecommended = () => {
    if (selected.isEmergency) {
      navigate('/urgencias');
      return;
    }
    setBookingPrefill({
      treatmentSlug: selected.recommendedTreatmentSlug,
      isEmergency: false,
    });
    navigate('/agendar');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {SYMPTOMS.map((sym) => {
          const Icon = IconMap[sym.iconName];
          const isActive = sym.id === selected.id;
          return (
            <button
              key={sym.id}
              type="button"
              onClick={() => setSelected(sym)}
              aria-pressed={isActive}
              className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-200 md:p-5 ${
                isActive
                  ? sym.isEmergency
                    ? 'border-danger bg-danger-tint shadow-clinical-sm'
                    : 'border-teal bg-teal-tint shadow-clinical-sm'
                  : 'border-line bg-porcelain hover:border-line-strong hover:bg-white'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? sym.isEmergency
                        ? 'border-danger bg-danger text-white'
                        : 'border-teal bg-teal text-white'
                      : sym.isEmergency
                        ? 'border-danger-border bg-danger-tint text-danger'
                        : 'border-line bg-white text-pine'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-extrabold text-pine">{sym.label}</p>
                  <p className="mt-0.5 text-[12px] font-medium text-muted">{sym.shortDesc}</p>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isActive
                    ? sym.isEmergency
                      ? 'translate-x-0.5 text-danger'
                      : 'translate-x-0.5 text-teal-hover'
                    : 'text-subtle group-hover:translate-x-0.5'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Live Recommendation Panel */}
      <div
        className={`animate-fade-up flex flex-col justify-between gap-5 rounded-2xl border p-6 md:flex-row md:items-center md:p-7 ${
          selected.isEmergency
            ? 'border-danger-border bg-danger-tint'
            : 'border-gold-border bg-white shadow-clinical-sm'
        }`}
      >
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.08em] ${
                selected.isEmergency
                  ? 'bg-danger text-white'
                  : 'border border-gold-border bg-gold-tint text-gold-text'
              }`}
            >
              Recomendación clínica
            </span>
            <span className="text-[12px] font-semibold text-muted">
              {selected.toothZoneLabel} · {selected.duration}
            </span>
          </div>
          <h3 className="font-display text-[22px] font-bold text-pine md:text-[25px]">
            {selected.recommendedTitle}
          </h3>
          <p className="text-[14px] leading-relaxed text-muted">{selected.recommendedReason}</p>
        </div>

        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleBookRecommended}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[13.5px] font-bold text-white shadow-sm transition-colors ${
              selected.isEmergency
                ? 'bg-danger hover:bg-danger-hover'
                : 'bg-teal hover:bg-teal-hover'
            }`}
          >
            <Calendar className="h-4 w-4" />
            {selected.isEmergency ? 'Ver Triaje Urgente' : 'Agendar este protocolo'}
          </button>
          {!selected.isEmergency && (
            <button
              type="button"
              onClick={() => navigate(`/tratamientos/${selected.recommendedTreatmentSlug}`)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line-strong bg-porcelain px-5 py-3 text-[13.5px] font-bold text-pine transition-colors hover:bg-mist"
            >
              Ver detalles
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
