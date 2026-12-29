import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, CreditCard, MessageCircle, ShieldCheck, Stethoscope } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { BRAND } from '../config/brand';
import { buildWhatsAppUrl, calculateFinancing, formatCOPNbsp } from '../utils/format';
import { useClinic } from '../context/ClinicContext';

const TERM_OPTIONS = [6, 12, 18, 24] as const;

interface FinancingCalculatorProps {
  /** Cuando el usuario elige simular un plan desde la lista, se activa ese descuento exacto. */
  selectedPlanTrigger?: { id: string; nonce: number } | null;
}

export const FinancingCalculator: React.FC<FinancingCalculatorProps> = ({ selectedPlanTrigger }) => {
  const navigate = useNavigate();
  const { setBookingPrefill } = useClinic();
  const [treatmentId, setTreatmentId] = useState(TREATMENTS[0].id);
  const [quantity, setQuantity] = useState(1);
  const [months, setMonths] = useState<number>(12);
  // Por defecto ningún convenio o descuento viene activado (precio de lista).
  const [hasAgreement, setHasAgreement] = useState(false);
  const [selectedAgreementId, setSelectedAgreementId] = useState<string>(BRAND.insurances[0].id);
  const [downPercent, setDownPercent] = useState(0);

  useEffect(() => {
    if (!selectedPlanTrigger) return;
    const match = BRAND.insurances.find((i) => i.id === selectedPlanTrigger.id);
    if (match) {
      setHasAgreement(true);
      setSelectedAgreementId(match.id);
    }
  }, [selectedPlanTrigger]);

  const treatment = TREATMENTS.find((t) => t.id === treatmentId) ?? TREATMENTS[0];
  const agreement = BRAND.insurances.find((i) => i.id === selectedAgreementId) ?? BRAND.insurances[0];
  const discountPercent = hasAgreement ? agreement.discount : 0;

  const subtotalRaw = treatment.priceFrom * quantity;
  const downPayment = Math.round(subtotalRaw * ((100 - discountPercent) / 100) * (downPercent / 100));

  const calc = useMemo(
    () =>
      calculateFinancing({
        basePrice: treatment.priceFrom,
        quantity,
        downPayment,
        discountPercent,
        months,
      }),
    [treatment.priceFrom, quantity, downPayment, discountPercent, months]
  );

  const planAgreements = BRAND.insurances.filter((i) => i.kind === 'plan');
  const insurerAgreements = BRAND.insurances.filter((i) => i.kind === 'convenio');

  const handleBookWithFinancing = () => {
    setBookingPrefill({
      treatmentSlug: treatment.slug,
      agreementId: hasAgreement ? agreement.id : undefined,
      financingSummary: `${formatCOPNbsp(calc.monthlyPayment)} / mes × ${months} cuotas (${
        discountPercent > 0 ? `con ${agreement.shortName} −${discountPercent}%` : 'valor de lista, sin convenio'
      })`,
    });
    navigate('/agendar');
  };

  const waUrl = buildWhatsAppUrl(
    `Hola ${BRAND.name}, simulé en su calculadora:\n• Tratamiento: ${treatment.shortTitle} (x${quantity})\n• Plazo: ${months} cuotas sin interés\n• Descuento: ${hasAgreement ? `${agreement.name} (−${discountPercent}%)` : 'Ninguno (valor de lista)'}\n• Cuota estimada: ${formatCOPNbsp(calc.monthlyPayment)} / mes\nQuisiera confirmar valoración y condiciones de pago.`
  );

  return (
    <div className="grid grid-cols-1 gap-8 rounded-3xl border border-gold-border bg-white p-6 shadow-clinical lg:grid-cols-12 lg:p-9">
      {/* Left controls */}
      <div className="space-y-6 lg:col-span-7">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-hover">
            <span className="h-[1px] w-5 bg-gold" />
            Calculadora de cuotas
          </span>
          <h2 className="mt-2 font-display text-[28px] font-bold leading-tight text-pine md:text-[32px]">
            Estima tu inversión mensual
          </h2>
          <p className="mt-1.5 text-[14px] text-muted">
            Parte del valor de lista y activa opcionalmente un plan de Aurea Care Club o un convenio para ver el ahorro exacto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block sm:col-span-2">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <Stethoscope className="h-3.5 w-3.5 text-teal" />
              Tratamiento
            </span>
            <select
              value={treatmentId}
              onChange={(e) => setTreatmentId(e.target.value)}
              className="w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-[14px] font-semibold text-ink transition-colors focus:border-teal focus:outline-none"
            >
              {TREATMENTS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortTitle} ({formatCOPNbsp(t.priceFrom)})
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center gap-1.5 text-[12px] font-bold text-ink">
              <CreditCard className="h-3.5 w-3.5 text-teal" />
              Unidades
            </span>
            <select
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full rounded-xl border border-line-strong bg-white px-3.5 py-3 text-[14px] font-semibold text-ink transition-colors focus:border-teal focus:outline-none"
            >
              {[1, 2, 3, 4].map((q) => (
                <option key={q} value={q}>
                  {q} {q === 1 ? 'unidad' : 'unidades'}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Plazo cuotas */}
        <div>
          <span className="mb-2 block text-[12px] font-bold text-ink">
            Plazo de financiación directa (0% interés)
          </span>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {TERM_OPTIONS.map((term) => {
              const active = months === term;
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => setMonths(term)}
                  className={`rounded-xl border px-3 py-3 text-[13px] font-bold transition-all ${
                    active
                      ? 'border-gold bg-pine text-gold-light shadow-sm'
                      : 'border-line bg-mist text-ink hover:border-line-strong hover:bg-porcelain'
                  }`}
                >
                  {term} cuotas
                  {term === 12 && <span className="block text-[10px] font-medium opacity-85">Plazo habitual</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cuota inicial slider */}
        <div>
          <div className="mb-2 flex items-center justify-between text-[12px] font-bold">
            <span className="text-ink">Cuota inicial opcional</span>
            <span className="whitespace-nowrap tabular-nums text-teal-hover">
              {downPercent}% ({formatCOPNbsp(calc.effectiveDown)})
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={50}
            step={10}
            value={downPercent}
            onChange={(e) => setDownPercent(Number(e.target.value))}
            aria-label="Porcentaje de cuota inicial"
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-mist accent-teal"
          />
          <div className="mt-1 flex justify-between text-[11px] font-medium text-subtle">
            <span className="whitespace-nowrap">0% ($&nbsp;0)</span>
            <span>20%</span>
            <span>50%</span>
          </div>
        </div>

        {/* Agreement toggle */}
        <div className="rounded-2xl border border-teal-border bg-teal-tint p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-teal-hover" />
              <div>
                <p className="text-[13.5px] font-bold text-pine">
                  ¿Tienes plan Aurea Care Club o póliza?
                </p>
                <p className="text-[12px] text-muted">
                  Ahorra entre 10% y 20% según el plan o convenio seleccionado.
                </p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasAgreement}
              aria-label="Activar descuento de plan o convenio"
              onClick={() => setHasAgreement((v) => !v)}
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                hasAgreement ? 'bg-teal' : 'bg-line-strong'
              }`}
            >
              <span
                className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                  hasAgreement ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {hasAgreement && (
            <div className="mt-4 space-y-3 border-t border-teal-border/70 pt-3">
              <div>
                <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
                  Planes Aurea Care Club
                </p>
                <div className="flex flex-wrap gap-2">
                  {planAgreements.map((ins) => {
                    const act = selectedAgreementId === ins.id;
                    return (
                      <button
                        key={ins.id}
                        type="button"
                        onClick={() => setSelectedAgreementId(ins.id)}
                        className={`rounded-lg border px-3 py-1.5 text-[12px] font-bold transition-colors ${
                          act
                            ? 'border-pine bg-pine text-gold-light'
                            : 'border-teal-border bg-white text-pine hover:bg-porcelain'
                        }`}
                      >
                        {ins.shortName} (−{ins.discount}%)
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
                  Convenios y pólizas
                </p>
                <div className="flex flex-wrap gap-2">
                  {insurerAgreements.map((ins) => {
                    const act = selectedAgreementId === ins.id;
                    return (
                      <button
                        key={ins.id}
                        type="button"
                        onClick={() => setSelectedAgreementId(ins.id)}
                        className={`rounded-lg border px-3 py-1.5 text-[12px] font-bold transition-colors ${
                          act
                            ? 'border-pine bg-pine text-gold-light'
                            : 'border-teal-border bg-white text-pine hover:bg-porcelain'
                        }`}
                      >
                        {ins.shortName} (−{ins.discount}%)
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right dark summary card */}
      <div className="flex flex-col justify-between gap-6 rounded-2xl bg-pine p-6 text-white lg:col-span-5 lg:p-8">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light">
            Cuota estimada mensual
          </p>
          <p className="mt-3 whitespace-nowrap tabular-nums font-display text-[40px] font-bold leading-none text-white sm:text-[46px]">
            {formatCOPNbsp(calc.monthlyPayment)}
          </p>
          <p className="mt-2 text-[13.5px] text-[#C7D8D4]">
            {BRAND.currency} / mes durante {months} meses · <strong className="text-gold-light">0% interés</strong>
          </p>

          <dl className="mt-6 space-y-3 border-t border-pine-mid pt-5 text-[13.5px]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#C7D8D4]">Valor lista ({quantity}×)</dt>
              <dd className="whitespace-nowrap tabular-nums font-bold text-white">
                {formatCOPNbsp(calc.subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#C7D8D4]">
                {discountPercent > 0 ? `Descuento ${agreement.shortName} (${discountPercent}%)` : 'Descuento (ninguno)'}
              </dt>
              <dd className="whitespace-nowrap tabular-nums font-bold text-gold-light">
                − {formatCOPNbsp(calc.discountAmount)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#C7D8D4]">Cuota inicial</dt>
              <dd className="whitespace-nowrap tabular-nums font-bold text-white">
                {formatCOPNbsp(calc.effectiveDown)}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-pine-mid pt-3 text-[14.5px]">
              <dt className="font-bold text-white">Total financiado</dt>
              <dd className="whitespace-nowrap tabular-nums font-extrabold text-gold-light">
                {formatCOPNbsp(calc.financedTotal)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleBookWithFinancing}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3.5 text-[14px] font-bold text-pine transition-colors hover:bg-gold-light"
          >
            <Calendar className="h-4 w-4" />
            Agendar con esta estimación
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-pine-mid bg-pine-soft px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-pine-mid"
          >
            <MessageCircle className="h-4 w-4 text-gold-light" />
            Enviar simulación por WhatsApp
          </a>
          <p className="pt-1 text-[11px] leading-relaxed text-[#9DB6B0]">
            Valores de referencia ilustrativos. El presupuesto definitivo se entrega tras la valoración clínica.
          </p>
        </div>
      </div>
    </div>
  );
};
