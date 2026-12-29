import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Lock, ShieldCheck } from 'lucide-react';
import { BRAND } from '../config/brand';

type LegalSlug = 'habeas-data' | 'consentimiento-informado' | 'habilitacion';

const DOCS: Record<
  LegalSlug,
  {
    icon: React.ComponentType<{ className?: string }>;
    eyebrow: string;
    title: string;
    updated: string;
    intro: string;
    sections: { heading: string; body: string }[];
  }
> = {
  'habeas-data': {
    icon: Lock,
    eyebrow: 'Ley 1581 de 2012 · Decreto 1377 de 2013 (Colombia)',
    title: 'Política de Tratamiento de Datos Personales (Habeas Data)',
    updated: 'Actualizado en 2026 · Texto modelo de portafolio',
    intro: `En cumplimiento de la Ley Estatutaria 1581 de 2012 y sus decretos reglamentarios en Colombia, ${BRAND.legalName} establece los lineamientos para la recolección, almacenamiento, uso, circulación y supresión de datos personales suministrados a través de este sitio web.`,
    sections: [
      {
        heading: '1. Responsable del tratamiento',
        body: `${BRAND.legalName}, con domicilio en ${BRAND.addressFull}, correo electrónico ${BRAND.email} y línea de citas generales ${BRAND.phoneDisplay}.`,
      },
      {
        heading: '2. Finalidad de los datos recolectados',
        body: 'Los datos de contacto (nombre, celular/WhatsApp, correo electrónico, convenio o motivo de consulta) se emplean únicamente para confirmar, reprogramar o cancelar citas odontológicas, elaborar cotizaciones solicitadas y enviar indicaciones pre o post consulta. En esta demostración estática los datos se guardan exclusivamente en el almacenamiento local del navegador del usuario.',
      },
      {
        heading: '3. Datos sensibles y fotografías clínicas',
        body: 'La información de salud y las imágenes intraorales o faciales son datos sensibles conforme al artículo 5 de la Ley 1581 de 2012. Su recolección en una clínica real requiere autorización explícita e informada. En el simulador de selfie de esta demo, la imagen se procesa localmente en el dispositivo y no se carga a ningún servidor.',
      },
      {
        heading: '4. Derechos del titular (ARCO)',
        body: `Todo titular puede conocer, actualizar, rectificar y solicitar la supresión de sus datos personales, así como revocar la autorización otorgada, enviando una solicitud escrita a ${BRAND.email}.`,
      },
      {
        heading: '5. Vigencia y canales de atención',
        body: 'Esta política entra en vigencia desde su publicación y podrá actualizarse para reflejar cambios normativos o de operación clínica. La línea de urgencias 24/7 se reserva exclusivamente para atención odontológica prioritaria.',
      },
    ],
  },
  'consentimiento-informado': {
    icon: FileText,
    eyebrow: 'Ética clínica y relación odontólogo–paciente',
    title: 'Lineamientos de Consentimiento Informado Digital',
    updated: 'Actualizado en 2026 · Texto modelo de portafolio',
    intro:
      'El consentimiento informado garantiza que cada paciente comprenda con claridad su diagnóstico, las alternativas disponibles, los beneficios esperados, los riesgos posibles y los cuidados posteriores antes de iniciar cualquier procedimiento.',
    sections: [
      {
        heading: '1. Información clara y previa',
        body: 'Antes de realizar tratamientos restauradores, estéticos, endodónticos, ortodónticos o quirúrgicos, el especialista tratante explica por escrito los pasos, duración estimada, materiales propuestos y costos.',
      },
      {
        heading: '2. Pruebas previas en estética (Mock-up)',
        body: 'En rehabilitaciones con carillas o diseño de sonrisa digital, no se realiza ninguna preparación definitiva sin la validación previa de forma y proporción junto al paciente.',
      },
      {
        heading: '3. Alcance realista de los resultados',
        body: 'En salud oral no es posible garantizar resultados biológicos idénticos entre personas. Factores como el color base del esmalte, los hábitos de higiene, el bruxismo y el cumplimiento de controles influyen directamente en el pronóstico y durabilidad.',
      },
      {
        heading: '4. Uso de imágenes clínicas',
        body: 'Cualquier fotografía de antes y después publicada en medios digitales o portafolios de una clínica real debe contar con autorización escrita independiente y revocable del paciente.',
      },
    ],
  },
  habilitacion: {
    icon: ShieldCheck,
    eyebrow: 'Referencia Resolución 3100 de 2019 · Ministerio de Salud',
    title: 'Habilitación Secretaría de Salud y Bioseguridad',
    updated: 'Actualizado en 2026 · Texto modelo de portafolio',
    intro: `Esta sección ilustra cómo una clínica odontológica real en Colombia presenta su información de habilitación y bioseguridad conforme a la Resolución 3100 de 2019. Nota: ${BRAND.name} es una marca blanca de demostración.`,
    sections: [
      {
        heading: '1. Registro Especial de Prestadores de Servicios de Salud (REPS)',
        body: `${BRAND.healthLicense}. En producción, aquí debe publicarse el código real de habilitación expedido por la Secretaría de Salud correspondiente, los servicios habilitados y el distintivo visible en la sede.`,
      },
      {
        heading: '2. Talento humano inscrito en RETHUS',
        body: 'Todo odontólogo general o especialista que atiende en clínica real debe contar con tarjeta profesional y registro vigente en el Registro Único Nacional del Talento Humano en Salud (RETHUS).',
      },
      {
        heading: '3. Esterilización y bioseguridad',
        body: 'Protocolos de desinfección de superficies entre pacientes, autoclave Clase B con indicadores químicos y biológicos por ciclo, y disposición certificada de residuos hospitalarios.',
      },
      {
        heading: '4. Radiología odontológica',
        body: 'Los equipos de rayos X periapicales, panorámicos o CBCT requieren licencia de práctica médica vigente, blindaje verificado y dosimetría para el personal expuesto.',
      },
    ],
  },
};

export const LegalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const activeSlug: LegalSlug =
    slug === 'consentimiento-informado' || slug === 'habilitacion' ? slug : 'habeas-data';
  const doc = DOCS[activeSlug];
  const Icon = doc.icon;

  return (
    <div className="bg-porcelain py-10 lg:py-16">
      <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-bold text-teal-hover hover:text-pine"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        {/* Sub-navigation between the 3 legal pages */}
        <div className="flex flex-wrap gap-2">
          {[
            { slug: 'habeas-data', label: 'Habeas Data (Ley 1581)' },
            { slug: 'consentimiento-informado', label: 'Consentimiento Informado' },
            { slug: 'habilitacion', label: 'Habilitación Salud' },
          ].map((item) => (
            <Link
              key={item.slug}
              to={`/legal/${item.slug}`}
              className={`rounded-full border px-4 py-2 text-[12.5px] font-bold transition-colors ${
                item.slug === activeSlug
                  ? 'border-pine bg-pine text-gold-light'
                  : 'border-line-strong bg-white text-pine hover:bg-mist'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <article className="space-y-6 rounded-3xl border border-line bg-white p-6 shadow-clinical-sm md:p-10">
          <div className="flex items-start gap-4 border-b border-line pb-6">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-tint text-teal-hover">
              <Icon className="h-6 w-6" />
            </span>
            <div className="space-y-1.5">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-gold-text">
                {doc.eyebrow}
              </p>
              <h1 className="font-display text-[28px] font-bold leading-tight text-pine md:text-[34px]">
                {doc.title}
              </h1>
              <p className="text-[12px] font-medium text-muted">{doc.updated}</p>
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-ink">{doc.intro}</p>

          <div className="space-y-4">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="rounded-2xl border border-line bg-porcelain p-5">
                <h2 className="font-display text-[19px] font-bold text-pine">{sec.heading}</h2>
                <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="rounded-2xl border border-gold-border bg-gold-tint p-4 text-[13px] text-ink">
            <strong>Nota de demostración:</strong> Este documento sirve como plantilla modelo para proyectos
            odontológicos en Colombia. Antes de publicar una clínica real, debe ser validado por su asesor jurídico.
            Contacto modelo:{' '}
            <a href={`mailto:${BRAND.email}`} className="font-bold text-teal-hover underline">
              {BRAND.email}
            </a>
            .
          </div>
        </article>
      </div>
    </div>
  );
};
