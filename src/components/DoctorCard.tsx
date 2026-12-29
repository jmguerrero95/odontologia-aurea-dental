import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { assetUrl } from '../config/brand';
import type { Doctor } from '../data/doctors';

interface DoctorCardProps {
  doctor: Doctor;
  onSelectProfile?: (doctor: Doctor) => void;
  onBookDoctor?: (doctor: Doctor) => void;
}

export const DoctorCard: React.FC<DoctorCardProps> = ({ doctor, onSelectProfile, onBookDoctor }) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-clinical-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-border hover:shadow-clinical">
      <button
        type="button"
        onClick={() => onSelectProfile?.(doctor)}
        className="relative block aspect-[5/6] w-full overflow-hidden bg-mist text-left"
      >
        <img
          src={assetUrl(doctor.image)}
          alt={doctor.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-flex w-fit items-center rounded-full border border-gold-border bg-gold-tint px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.08em] text-gold-text">
          {doctor.shortRole}
        </span>
        <h3 className="font-display text-[19px] font-bold leading-snug text-pine">{doctor.name}</h3>
        <p className="text-[12.5px] leading-relaxed text-muted">{doctor.credentials}</p>
        <p className="text-[11.5px] font-bold text-teal-hover">{doctor.registry}</p>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-3.5">
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-ink">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            {doctor.rating}
            <span className="font-normal text-subtle">({doctor.reviewsCount})</span>
          </span>
          <button
            type="button"
            onClick={() => (onBookDoctor ? onBookDoctor(doctor) : onSelectProfile?.(doctor))}
            className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-teal-hover transition-colors hover:text-pine"
          >
            Agendar
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
