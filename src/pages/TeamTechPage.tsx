import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Globe, Languages, ShieldCheck, Star, X } from 'lucide-react';
import { DOCTORS, type Doctor } from '../data/doctors';
import { assetUrl, BRAND } from '../config/brand';
import { useClinic } from '../context/ClinicContext';
import { DoctorCard } from '../components/DoctorCard';

const TECH_EQUIPMENT = [
  {
    img: 'images/tech_scanner.jpg',
    title: 'Escáner iTero Element 5D',
    desc: 'Impresión óptica 3D sin pastas en menos de 3 minutos con detección temprana de caries interproximales.',
  },
  {
    img: 'images/tech_consult.jpg',
    title: 'Tomografía CBCT 3D',
    desc: 'Imagen tridimensional de mínima radiación para planificar implantes, extracciones y endodoncias guiadas.',
  },
  {
    img: 'images/treat_endo.jpg',
    title: 'Microscopio Carl Zeiss 25×',
    desc: 'Magnificación óptica quirúrgica para preservación conservadora de esmalte y conductos complejos.',
  },
  {
    img: 'images/treat_laser.jpg',
    title: 'Láser de Diodo Terapéutico',
    desc: 'Armonización gingival sin bisturí ni suturas, con sangrado mínimo y recuperación en tiempo récord.',
  },
];

export const TeamTechPage: React.FC = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const navigate = useNavigate();
  const { setBookingPrefill } = useClinic();

  const bookWith = (doc: Doctor) => {
    setBookingPrefill({ doctorId: doc.id });
    setSelectedDoctor(null);
    navigate('/agendar');
  };

  return (
    <div className="bg-porcelain">
      {/* Clinic Hero */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.15em] text-teal-hover">
              <span className="h-[2px] w-5 rounded-full bg-gold" />
              Arquitectura clínica & bioseguridad
            </span>
            <h1 className="font-display text-[36px] font-bold leading-tight text-pine md:text-[46px]">
              Un santuario odontológico diseñado para tu calma
            </h1>
            <p className="text-[15.5px] leading-relaxed text-muted">
              4 suites privadas insonorizadas, aromaterapia, pantallas en techo para relajación, central de
              esterilización tipo hospitalario ISO y equipamiento de diagnóstico digital propio.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-teal-border bg-teal-tint px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-teal-hover">
                Aire HEPA + UV-C
              </span>
              <span className="rounded-full bg-pine px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold-light">
                Autoclave Clase B
              </span>
              <span className="rounded-full border border-gold-border bg-gold-tint px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-gold-text">
                Sedación consciente
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-line shadow-clinical lg:col-span-6">
            <img
              src={assetUrl('images/clinic_suite.jpg')}
              alt="Suite odontológica moderna y minimalista en Aurea Dental"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Equipment grid */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-hover">
              Equipamiento propio
            </span>
            <h2 className="font-display text-[32px] font-bold text-pine md:text-[36px]">
              Tecnología de precisión en cada consulta
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_EQUIPMENT.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-line bg-porcelain shadow-clinical-sm"
              >
                <img
                  src={assetUrl(item.img)}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="space-y-1.5 p-5">
                  <h3 className="font-display text-[19px] font-bold text-pine">{item.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Medical Team */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-hover">
            Especialistas RETHUS
          </span>
          <h2 className="font-display text-[32px] font-bold text-pine md:text-[36px]">
            Conoce a los doctores que diseñan tu sonrisa
          </h2>
          <p className="text-[14.5px] text-muted">Haz clic en cualquier especialista para ver su hoja de vida e idiomas.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc) => (
            <DoctorCard
              key={doc.id}
              doctor={doc}
              onSelectProfile={setSelectedDoctor}
              onBookDoctor={bookWith}
            />
          ))}
        </div>

        {/* Turismo Dental VIP */}
        <section
          id="turismo-vip"
          className="flex flex-col items-start justify-between gap-6 rounded-3xl border-2 border-gold bg-pine p-7 text-white shadow-gold-glow pattern-grid-dark lg:flex-row lg:items-center lg:p-10"
        >
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-light/40 bg-gold/20 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-gold-light">
              <Globe className="h-3.5 w-3.5" />
              Pacientes internacionales · Español / English / Français
            </span>
            <h2 className="font-display text-[28px] font-bold leading-snug text-white md:text-[34px]">
              Turismo Dental VIP: tu tratamiento completo en 5–7 días
            </h2>
            <p className="text-[14px] leading-relaxed text-[#C7D8D4]">
              Evaluación previa por videollamada, laboratorio CAD/CAM propio, traslado privado aeropuerto–clínica y
              alianza con hoteles boutique en {BRAND.zone}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setBookingPrefill({ treatmentSlug: 'diseno-de-sonrisa-3d' });
              navigate('/agendar');
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-[14px] font-extrabold text-pine transition-colors hover:bg-gold-light"
          >
            <Globe className="h-4 w-4" />
            Cotizar Plan Internacional
          </button>
        </section>
      </section>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-pine/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedDoctor(null)}
        >
          <div
            className="animate-fade-up relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-gold-border bg-white shadow-clinical sm:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Cerrar perfil"
              onClick={() => setSelectedDoctor(null)}
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-pine shadow hover:bg-mist"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="sm:col-span-5 bg-mist">
              <img
                src={assetUrl(selectedDoctor.image)}
                alt={selectedDoctor.name}
                className="h-64 w-full object-cover object-top sm:h-full"
              />
            </div>
            <div className="space-y-4 p-6 sm:col-span-7">
              <div>
                <span className="rounded-full border border-gold-border bg-gold-tint px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-gold-text">
                  {selectedDoctor.registry}
                </span>
                <h3 className="mt-2 font-display text-[24px] font-bold text-pine">{selectedDoctor.name}</h3>
                <p className="text-[13px] font-semibold text-teal-hover">{selectedDoctor.role}</p>
              </div>
              <p className="text-[13.5px] leading-relaxed text-muted">{selectedDoctor.bio}</p>

              <div className="space-y-2 text-[12.5px] text-ink">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-teal" />
                  <span>{selectedDoctor.university}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Languages className="h-4 w-4 text-teal" />
                  <span>Idiomas: {selectedDoctor.languages.join(', ')}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-teal" />
                  <span>{selectedDoctor.availability}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  <span>{selectedDoctor.rating}/5 basado en {selectedDoctor.reviewsCount} reseñas verificadas</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => bookWith(selectedDoctor)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-[13.5px] font-bold text-white hover:bg-teal-hover"
              >
                <Calendar className="h-4 w-4" />
                Agendar cita con {selectedDoctor.name.split(' ')[1]}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
