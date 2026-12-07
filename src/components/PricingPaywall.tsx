import React from 'react';
import { PRICING_PLANS } from '../data/agenticoData';

interface PricingPaywallProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingPaywall: React.FC<PricingPaywallProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="scroll-mt-16 border-b border-stone-200 bg-[#F6F4EF] py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-xs bg-[#EA4B24]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
            PRICING
          </span>
        </div>

        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
          Fixed scope. <span className="text-stone-400">Agreed upfront, with a clear guarantee.</span>
        </h2>

        <div className="mt-12 space-y-6">
          {PRICING_PLANS.map((plan) => {
            const isDark = plan.highlighted;
            return (
              <div
                key={plan.id}
                className={`relative grid overflow-hidden rounded-2xl border lg:grid-cols-12 ${
                  isDark
                    ? 'border-[#141413] bg-[#141413] text-white shadow-xl'
                    : 'border-stone-200 bg-white text-[#141413]'
                }`}
              >
                {plan.badge && (
                  <span className="absolute left-6 top-0 rounded-b-md bg-[#EA4B24] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                    {plan.badge}
                  </span>
                )}

                {/* Left Price & CTA Column */}
                <div
                  className={`flex flex-col justify-between p-7 lg:col-span-4 ${
                    isDark ? 'border-b border-stone-800 lg:border-b-0 lg:border-r' : 'border-b border-stone-200 lg:border-b-0 lg:border-r'
                  }`}
                >
                  <div className={plan.badge ? 'pt-3' : ''}>
                    <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                    <p className={`mt-1 text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                      {plan.subtitle}
                    </p>
                  </div>

                  <div className="mt-8">
                    <div className="flex items-baseline gap-1.5">
                      {plan.pricePrefix && (
                        <span className={`text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                          {plan.pricePrefix}
                        </span>
                      )}
                      <span className="font-display text-4xl font-bold tracking-tight">{plan.price}</span>
                      <span className={`text-xs ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                        {plan.unit}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectPlan(plan.id)}
                      className={`mt-5 w-full cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                        isDark
                          ? 'bg-[#EA4B24] text-white hover:bg-[#d43f1a]'
                          : 'border border-stone-200 bg-white text-[#141413] hover:border-[#141413]'
                      }`}
                    >
                      {plan.cta}
                    </button>
                  </div>
                </div>

                {/* Right Spec Rows Column */}
                <div
                  className={`divide-y lg:col-span-8 ${
                    isDark ? 'divide-stone-800 bg-white text-[#141413]' : 'divide-stone-100'
                  }`}
                >
                  {plan.rows.map((row) => (
                    <div key={row.label} className="grid gap-2 px-7 py-4 sm:grid-cols-12 sm:items-center">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-400 sm:col-span-3">
                        {row.label}
                      </div>
                      <div className="text-xs leading-relaxed text-stone-700 sm:col-span-9">{row.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
