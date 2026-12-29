import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MEMBERSHIP_PLANS, PLAN_COMPARISON } from '../data/plans';
import { BRAND } from '../config/brand';
import { formatCOPNbsp } from '../utils/format';
import { useClinic } from '../context/ClinicContext';
import { FinancingCalculator } from '../components/FinancingCalculator';

export const PlansPage: React.FC = () => {
  const [annual, setAnnual] = useState(false);
  const [planTrigger, setPlanTrigger] = useState<{ id: string; nonce: number } | null>(null);
  const navigate = useNavigate();
  const { activePlanId, selectPlan, setBookingPrefill } = useClinic();

  const handleSimulatePlan = (planId: string) => {
    selectPlan(planId);
    setPlanTrigger({ id: planId, nonce: Date.now() });
    const el = document.getElementById('calculadora');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookWithPlan = (planId: string, planName: string, discountPercent: number) => {
    selectPlan(planId);
    setBookingPrefill({
      treatmentSlug: 'profilaxis-ultrasonica-airflow',
      agreementId: planId,
      financingSummary: `Interés en membresía ${planName} (−${discountPercent}% · ${annual ? 'facturación anual' : 'mensual'})`,
    });
    navigate('/agendar');
  };

  const conveniosOnly = BRAND.insurances.filter((i) => i.kind === 'convenio');

  return (
    <div className="bg-porcelain">
      <section className="bg-pine py-12 text-white lg:py-16">
        <div className="mx-auto max-w-7xl space-y-3 px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gold-light">
            <span className="h-[1px] w-5 bg-gold" />
            Transparencia financiera
          </span>
          <h1 className="font-display text-[36px] font-bold leading-tight text-white md:text-[46px]">
            Planes Aurea Care Club & Financiación
          </h1>
          <p className="max-w-2xl text-[15.5px] text-[#C7D8D4]">
            Calcula tu cuota mensual partiendo del valor de lista y compara nuestras membresías preventivas anuales sin
            cláusulas ocultas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Interactive Financing Calculator */}
        <div id="calculadora" className="scroll-mt-24">
          <FinancingCalculator selectedPlanTrigger={planTrigger} />
        </div>

        {/* Membership Plans */}
        <div className="space-y-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-hover">
                <span className="h-[1px] w-5 bg-gold" />
                Aurea Care Club
              </span>
              <h2 className="font-display text-[32px] font-bold text-pine md:text-[36px]">
                Membresías de prevención y cuidado continuo
              </h2>
            </div>

            <div className="inline-flex items-center rounded-xl border border-line bg-white p-1 shadow-clinical-sm">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-lg px-4 py-2 text-[12.5px] font-bold transition-colors ${
                  !annual ? 'bg-pine text-gold-light' : 'text-muted hover:text-pine'
                }`}
              >
                Pago mensual
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`rounded-lg px-4 py-2 text-[12.5px] font-bold transition-colors ${
                  annual ? 'bg-pine text-gold-light' : 'text-muted hover:text-pine'
                }`}
              >
                Anual (hasta −20%)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan) => {
              const effectiveMonthly = annual
                ? Math.round(plan.monthlyPrice * (1 - plan.annualDiscountPercent / 100))
                : plan.monthlyPrice;
              const isDark = Boolean(plan.featured);
              const isSelected = activePlanId === plan.id;

              return (
                <article
                  key={plan.id}
                  className={`flex flex-col gap-5 rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-0.5 ${
                    isDark
                      ? 'border-gold bg-pine text-white shadow-clinical'
                      : 'border-line bg-white text-ink shadow-clinical-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                        isDark ? 'text-gold-light' : 'text-teal-hover'
                      }`}
                    >
                      {plan.tier}
                    </span>
                    {plan.badge && (
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                          isDark
                            ? 'bg-gold text-pine'
                            : 'border border-teal-border bg-teal-tint text-teal-hover'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className={`font-display text-[26px] font-bold ${isDark ? 'text-white' : 'text-pine'}`}>
                      {plan.name}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                      <span
                        className={`whitespace-nowrap tabular-nums font-display text-[36px] font-bold leading-none ${
                          isDark ? 'text-gold-light' : 'text-pine'
                        }`}
                      >
                        {formatCOPNbsp(effectiveMonthly)}
                      </span>
                      <span className={`whitespace-nowrap text-[13px] ${isDark ? 'text-[#C7D8D4]' : 'text-muted'}`}>
                        / mes
                      </span>
                    </div>
                    {annual && (
                      <p className={`mt-1 text-[11.5px] font-semibold ${isDark ? 'text-gold-light' : 'text-teal-hover'}`}>
                        Pago anual {formatCOPNbsp(effectiveMonthly * 12)} (ahorras {plan.annualDiscountPercent}%)
                      </p>
                    )}
                    <p className={`mt-2.5 text-[13px] leading-relaxed ${isDark ? 'text-[#C7D8D4]' : 'text-muted'}`}>
                      {plan.subtitle}
                    </p>
                  </div>

                  <ul className={`flex-1 space-y-2.5 border-t pt-5 text-[13px] ${isDark ? 'border-pine-mid' : 'border-line'}`}>
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-gold' : 'text-teal'}`} />
                        <span className={isDark ? 'text-[#E8F0EE]' : 'text-ink'}>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => handleSimulatePlan(plan.id)}
                      className={`w-full rounded-xl px-5 py-3.5 text-[13.5px] font-bold transition-colors ${
                        isDark
                          ? 'bg-gold text-pine hover:bg-gold-light'
                          : 'bg-teal text-white hover:bg-teal-hover'
                      }`}
                    >
                      {plan.cta} (−{plan.discountPercent}%)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookWithPlan(plan.id, plan.name, plan.discountPercent)}
                      className={`w-full rounded-xl border px-4 py-2.5 text-[12.5px] font-semibold transition-colors ${
                        isDark
                          ? 'border-pine-mid text-[#E8F0EE] hover:border-gold-light'
                          : 'border-line text-pine hover:bg-mist'
                      }`}
                    >
                      {isSelected ? 'Agendar con este plan' : 'Consultar afiliación'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Comparison table */}
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-clinical-sm">
          <div className="border-b border-line px-6 py-5">
            <h3 className="font-display text-[22px] font-bold text-pine">Comparativa de beneficios</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-[13.5px]">
              <thead className="bg-mist text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                <tr>
                  <th className="px-6 py-3.5">Beneficio</th>
                  <th className="px-4 py-3.5">Essential</th>
                  <th className="bg-teal-tint/60 px-4 py-3.5 text-pine">Estética Plus</th>
                  <th className="px-4 py-3.5">Familia VIP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PLAN_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-3.5 font-semibold text-pine">{row.feature}</td>
                    <td className="px-4 py-3.5 text-muted">{row.essential}</td>
                    <td className="bg-teal-tint/30 px-4 py-3.5 font-bold text-teal-hover">{row.plus}</td>
                    <td className="px-4 py-3.5 text-muted">{row.family}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment methods strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-mist px-6 py-5">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
            Pólizas & medios de pago
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-pine/80">
            {conveniosOnly.map((i) => (
              <span key={i.id}>{i.shortName}</span>
            ))}
            <span className="hidden h-3.5 w-[1px] bg-line-strong sm:inline-block" aria-hidden="true" />
            {BRAND.paymentMethods.slice(0, 3).map((pm) => (
              <span key={pm} className="text-teal-hover">{pm}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
