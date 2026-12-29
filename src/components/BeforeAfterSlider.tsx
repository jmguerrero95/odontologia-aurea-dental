import React, { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { assetUrl } from '../config/brand';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  aspectClass?: string;
  initialPercent?: number;
  isRawDataUrl?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeSrc,
  afterSrc,
  alt,
  aspectClass = 'aspect-[5/3]',
  initialPercent = 50,
  isRawDataUrl = false,
}) => {
  const [percent, setPercent] = useState(initialPercent);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(0, Math.min(100, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const resolvedBefore = isRawDataUrl ? beforeSrc : assetUrl(beforeSrc);
  const resolvedAfter = isRawDataUrl ? afterSrc : assetUrl(afterSrc);

  return (
    <div className="select-none">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative w-full overflow-hidden bg-mist touch-none cursor-ew-resize ${aspectClass}`}
      >
        {/* AFTER (base layer - full width) */}
        <img
          src={resolvedAfter}
          alt={`${alt} — después`}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* BEFORE (clipped cleanly from left) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <img
            src={resolvedBefore}
            alt={`${alt} — antes`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Badges */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-pine/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
          Antes
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-teal px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white shadow-sm">
          Después
        </span>

        {/* Divider line & draggable handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(11,43,38,0.45)]"
          style={{ left: `${percent}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-gold bg-white text-pine shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Keyboard-accessible range control */}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(percent)}
          aria-label={`Comparar antes y después: ${alt}`}
          onChange={(e) => setPercent(Number(e.target.value))}
          onPointerDown={(e) => e.stopPropagation()}
          className="sr-only"
        />
      </div>

      {/* Quick compare presets */}
      <div className="flex items-center justify-between gap-2 border-t border-line bg-porcelain/70 px-3 py-1.5 text-[11px] font-bold">
        <span className="text-subtle">Arrastra para comparar</span>
        <div className="flex items-center gap-1">
          {[
            { label: 'Antes', val: 100 },
            { label: '50/50', val: 50 },
            { label: 'Después', val: 0 },
          ].map((p) => {
            const active = Math.abs(percent - p.val) < 6;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => setPercent(p.val)}
                className={`rounded-md px-2 py-0.5 transition-colors ${
                  active ? 'bg-pine text-gold-light' : 'text-muted hover:bg-line/70 hover:text-pine'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
