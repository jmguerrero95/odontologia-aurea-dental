import React, { useEffect, useRef, useState } from 'react';
import { Camera, Download, MessageCircle, RotateCcw, Sparkles, Upload } from 'lucide-react';
import { assetUrl, BRAND } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/format';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ShadeOption {
  id: 'b1' | 'bl4' | 'bl2';
  label: string;
  desc: string;
  swatch: string;
  brightness: number;
  contrast: number;
  saturate: number;
}

const SHADES: ShadeOption[] = [
  {
    id: 'b1',
    label: 'Natural B1',
    desc: 'Armonía sutil y esmalte translúcido clásico.',
    swatch: '#F3EEE2',
    brightness: 1.07,
    contrast: 1.04,
    saturate: 0.94,
  },
  {
    id: 'bl4',
    label: 'Luminoso BL4',
    desc: 'El tono más pedido en Diseño de Sonrisa DSD.',
    swatch: '#FAF8F3',
    brightness: 1.13,
    contrast: 1.08,
    saturate: 0.88,
  },
  {
    id: 'bl2',
    label: 'Hollywood BL2',
    desc: 'Máxima luminosidad fotogénica de alto impacto.',
    swatch: '#FFFFFF',
    brightness: 1.19,
    contrast: 1.12,
    saturate: 0.82,
  },
];

export const SmileSelfieSimulator: React.FC = () => {
  const [selectedShade, setSelectedShade] = useState<ShadeOption>(SHADES[1]);
  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null);
  const [processedAfter, setProcessedAfter] = useState<string>('');
  const [isUsingDemo, setIsUsingDemo] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeBeforeSrc = uploadedSrc ?? assetUrl('images/ba_before_1.jpg');

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const maxW = 900;
      const scale = img.width > maxW ? maxW / img.width : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.filter = `brightness(${selectedShade.brightness}) contrast(${selectedShade.contrast}) saturate(${selectedShade.saturate})`;
      ctx.drawImage(img, 0, 0, w, h);
      // Subtle cool porcelain lift overlay (realistic enamel luminance)
      ctx.filter = 'none';
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = selectedShade.id === 'bl2' ? 'rgba(240, 248, 255, 0.28)' : 'rgba(248, 246, 240, 0.18)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      setProcessedAfter(canvas.toDataURL('image/jpeg', 0.9));
    };
    img.onerror = () => {
      if (!cancelled) setError('No pudimos cargar esa imagen. Intenta con un JPG o PNG válido.');
    };
    img.src = activeBeforeSrc;
    return () => {
      cancelled = true;
    };
  }, [activeBeforeSrc, selectedShade]);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Por favor selecciona una imagen JPG, PNG o WEBP.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('La imagen debe pesar menos de 10 MB.');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedSrc(reader.result);
        setIsUsingDemo(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = () => {
    if (!processedAfter) return;
    const a = document.createElement('a');
    a.href = processedAfter;
    a.download = `simulacion-aurea-${selectedShade.id}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const waUrl = buildWhatsAppUrl(
    `Hola ${BRAND.name}, probé el Simulador Digital DSD con el tono "${selectedShade.label}" y me gustaría recibir mi proyección profesional personalizada con un especialista.`
  );

  return (
    <section
      id="simulador-dsd"
      className="grid grid-cols-1 items-center gap-8 rounded-3xl border-2 border-gold bg-pine p-6 text-white shadow-gold-glow pattern-grid-dark lg:grid-cols-12 lg:p-10"
    >
      <div className="space-y-5 lg:col-span-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold-light/40 bg-gold/20 px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-gold-light">
          <Sparkles className="h-3.5 w-3.5" />
          Exclusivo online · Privacidad 100% local
        </span>
        <h2 className="font-display text-[30px] font-bold leading-tight text-white md:text-[36px]">
          Pre-Simulación Digital con tu Selfie
        </h2>
        <p className="text-[14.5px] leading-relaxed text-[#C7D8D4]">
          Sube una foto sonriendo con luz natural o prueba con nuestra imagen clínica de ejemplo. Tu foto se procesa{' '}
          <strong className="text-white">localmente en tu dispositivo</strong> y no se envía a ningún servidor.
        </p>

        {/* Shade selector */}
        <div className="space-y-2.5 pt-1">
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-gold-light">
            1. Elige el tono estimado
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {SHADES.map((sh) => {
              const active = sh.id === selectedShade.id;
              return (
                <button
                  key={sh.id}
                  type="button"
                  onClick={() => setSelectedShade(sh)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all ${
                    active
                      ? 'border-gold-light bg-teal text-white shadow-sm'
                      : 'border-pine-mid bg-pine-soft text-[#DCE7E4] hover:border-gold/50'
                  }`}
                >
                  <span
                    className="h-5 w-5 shrink-0 rounded-full border border-white/60 shadow-inner"
                    style={{ backgroundColor: sh.swatch }}
                  />
                  <span className="text-[12.5px] font-extrabold leading-tight">{sh.label}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[12.5px] text-[#C7D8D4]">{selectedShade.desc}</p>
        </div>

        {/* Upload + Actions */}
        <div className="flex flex-wrap gap-3 pt-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-[13.5px] font-extrabold text-pine transition-colors hover:bg-gold-light"
          >
            <Upload className="h-4 w-4" />
            {isUsingDemo ? 'Subir mi selfie' : 'Cambiar foto'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!processedAfter}
            className="inline-flex items-center gap-2 rounded-xl border border-gold-light/50 bg-pine-soft px-4 py-3 text-[13px] font-bold text-white transition-colors hover:bg-pine-mid disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Guardar vista
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-wa px-4 py-3 text-[13px] font-bold text-white transition-colors hover:bg-wa-hover"
          >
            <MessageCircle className="h-4 w-4" />
            Evaluación DSD real
          </a>
          {!isUsingDemo && (
            <button
              type="button"
              onClick={() => {
                setUploadedSrc(null);
                setIsUsingDemo(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-3 text-[12.5px] font-semibold text-gold-light hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Volver al ejemplo
            </button>
          )}
        </div>

        {error && (
          <p className="rounded-xl border border-danger-border bg-danger-tint px-4 py-2.5 text-[12.5px] font-semibold text-danger">
            {error}
          </p>
        )}
        <p className="text-[11px] text-[#A9BFBA]">
          * Vista previa orientativa de luminosidad. La simulación clínica real se realiza con escáner iTero 5D y mock-up en boca.
        </p>
      </div>

      {/* Right live canvas preview */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-2xl border border-gold/60 bg-pine-soft shadow-2xl">
          <div className="flex items-center justify-between border-b border-pine-mid px-4 py-2.5 text-[11.5px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-gold-light">
              <Camera className="h-3.5 w-3.5" />
              {isUsingDemo ? 'Imagen clínica de demostración' : 'Tu selfie cargada localmente'}
            </span>
            <span className="rounded-full bg-teal px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
              {selectedShade.label}
            </span>
          </div>

          {processedAfter ? (
            <BeforeAfterSlider
              beforeSrc={activeBeforeSrc}
              afterSrc={processedAfter}
              alt="Simulación de sonrisa"
              aspectClass="aspect-[5/3]"
              isRawDataUrl
            />
          ) : (
            <div className="flex aspect-[5/3] items-center justify-center text-[13px] font-semibold text-[#C7D8D4]">
              Preparando vista previa...
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
