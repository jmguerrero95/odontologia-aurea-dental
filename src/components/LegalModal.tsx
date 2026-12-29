import React, { useEffect } from 'react';
import { ShieldCheck, FileText, Lock, X } from 'lucide-react';
import { BRAND } from '../config/brand';

export type LegalDocType = 'habeas' | 'consent' | 'license' | null;

export const LegalModal: React.FC<{ docType: LegalDocType; onClose: () => void }> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const content = {
    habeas: {
      icon: Lock,
      title: 'Política de Privacidad & Habeas Data (Ley 1581)',
      subtitle: 'Tratamiento responsable de datos clínicos y de contacto',
      items: [
        `Responsable: ${BRAND.legalName}, con sede en ${BRAND.addressFull}.`,
        'Finalidad: Agendamiento de citas, confirmación por WhatsApp/correo, seguimiento clínico y elaboración de presupuestos solicitados por el titular.',
        'Confidencialidad de imágenes: Las fotografías enviadas al simulador DSD se procesan localmente en tu navegador cuando usas la vista previa y solo se comparten si tú decides enviarlas.',
        `Derechos del titular: Puedes solicitar actualización, rectificación o supresión de tus datos en ${BRAND.email}.`,
      ],
    },
    consent: {
      icon: FileText,
      title: 'Consentimiento Informado Digital',
      subtitle: 'Transparencia médica antes de cada procedimiento',
      items: [
        'Antes de realizar cualquier tratamiento estético, quirúrgico o endodóntico recibirás un documento claro con objetivos, alternativas, riesgos y cuidados post-procedimiento.',
        'En casos de Diseño de Sonrisa DSD, ningún procedimiento definitivo inicia sin la aprobación previa del mock-up real en boca.',
        'Las fotografías clínicas publicadas en nuestra galería cuentan con autorización expresa escrita del paciente.',
        'La firma digital del consentimiento puede completarse desde el celular antes de asistir a consulta.',
      ],
    },
    license: {
      icon: ShieldCheck,
      title: 'Habilitación Clínica & Bioseguridad',
      subtitle: 'Estándares hospitalarios verificados',
      items: [
        `${BRAND.healthLicense}.`,
        `Gestión de calidad certificada ${BRAND.isoBadge} en procesos de atención al paciente y esterilización.`,
        'Central de esterilización con autoclave Clase B, trazabilidad por lote y monitoreo biológico periódico.',
        'Radiología digital CBCT de baja dosis y aire filtrado HEPA + desinfección UV-C en todas las suites.',
      ],
    },
  }[docType];

  const Icon = content.icon;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-pine/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-fade-up w-full max-w-lg rounded-2xl border border-gold-border bg-white p-6 shadow-clinical md:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal-hover">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <h3 id="legal-modal-title" className="font-display text-[20px] font-bold leading-tight text-pine">
                {content.title}
              </h3>
              <p className="text-[12.5px] text-muted">{content.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-ink transition-colors hover:bg-line"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-5 space-y-3 text-[13.5px] leading-relaxed text-ink">
          {content.items.map((item, idx) => (
            <li key={idx} className="flex gap-2.5 rounded-xl border border-line bg-porcelain p-3.5">
              <span className="mt-0.5 font-extrabold text-teal-hover">{idx + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-pine px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-pine-soft"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
};
