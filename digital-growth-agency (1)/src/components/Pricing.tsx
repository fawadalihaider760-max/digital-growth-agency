import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, Sparkles, ArrowRight, Calculator, HelpCircle, ShieldCheck } from 'lucide-react';
import { PRICING_PLANS } from '../data/agencyData';

interface PricingProps {
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ darkMode, onOpenAuditModal }) => {
  const [annualBilling, setAnnualBilling] = useState(false);

  // Interactive Simple ROI Estimator State
  const [adSpend, setAdSpend] = useState<number>(5000);
  const [avgRoas, setAvgRoas] = useState<number>(3.5);

  const estimatedRevenue = Math.round(adSpend * avgRoas);
  const estimatedProfit = Math.round(estimatedRevenue - adSpend);

  return (
    <section id="pricing" className={`py-24 relative ${darkMode ? 'bg-slate-900/60' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing Tiers</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Invest in <span className="gradient-text">Predictable Growth</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            No hidden setup fees. No long-term lock-in contracts. Simple monthly plans tailored to your growth phase.
          </p>
        </div>

        {/* Monthly vs Annual Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-semibold ${!annualBilling ? (darkMode ? 'text-white' : 'text-slate-900') : 'text-slate-500'}`}>
            Monthly Billing
          </span>
          
          <button
            onClick={() => setAnnualBilling(!annualBilling)}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative ${
              annualBilling ? 'bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-slate-700'
            }`}
            aria-label="Toggle Billing Interval"
          >
            <div className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${
              annualBilling ? 'translate-x-6' : 'translate-x-0'
            }`} />
          </button>

          <span className={`text-sm font-semibold flex items-center gap-2 ${annualBilling ? (darkMode ? 'text-white' : 'text-slate-900') : 'text-slate-500'}`}>
            Annual Billing
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid (3 Plans) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {PRICING_PLANS.map((plan) => {
            const price = annualBilling ? plan.annualPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.id}
                whileHover={{ y: -6 }}
                className={`relative rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'gradient-border bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 shadow-2xl shadow-purple-600/20 scale-105 z-10'
                    : darkMode
                      ? 'glass-card border-slate-800'
                      : 'glass-card-light border-slate-200'
                }`}
              >
                {/* Popular Highlight Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  {/* Plan Name & Target */}
                  <div className="mb-4">
                    <h3 className={`text-2xl font-bold font-poppins ${darkMode || plan.popular ? 'text-white' : 'text-slate-900'}`}>
                      {plan.name}
                    </h3>
                    <p className="text-xs text-blue-400 font-semibold mt-1">{plan.bestFor}</p>
                  </div>

                  <p className={`text-xs mb-6 ${darkMode || plan.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                    {plan.description}
                  </p>

                  {/* Pricing Display */}
                  <div className="mb-8 pb-6 border-b border-slate-700/50">
                    <div className="flex items-baseline gap-1">
                      <span className={`text-4xl font-extrabold font-poppins ${darkMode || plan.popular ? 'text-white' : 'text-slate-900'}`}>
                        ${price.toLocaleString()}
                      </span>
                      <span className={`text-xs font-medium ${darkMode || plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                        / month
                      </span>
                    </div>
                    {annualBilling && (
                      <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">
                        Billed annually (Saved ${(plan.monthlyPrice - plan.annualPrice) * 12}/yr)
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs">
                        {feat.included ? (
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                            <X className="w-2.5 h-2.5" />
                          </div>
                        )}
                        <span className={
                          feat.included 
                            ? (darkMode || plan.popular ? 'text-slate-200' : 'text-slate-700')
                            : 'text-slate-500 line-through opacity-60'
                        }>
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  id={`select-plan-${plan.id}`}
                  onClick={onOpenAuditModal}
                  className={`w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30 hover:scale-[1.02]'
                      : darkMode
                        ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                        : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </motion.div>
            );
          })}
        </div>

        {/* Interactive Campaign ROI Calculator */}
        <div className={`p-8 sm:p-12 rounded-3xl border ${
          darkMode ? 'glass-panel border-slate-800' : 'glass-panel-light border-slate-200 shadow-xl'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Calculator className="w-3.5 h-3.5" />
                <span>Interactive Growth Estimator</span>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-extrabold font-poppins ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Estimate Your Campaign ROI
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Adjust your projected monthly ad spend to calculate anticipated revenue based on our historical client averages.
              </p>

              {/* Slider 1: Ad Spend */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Monthly Ad Budget:</span>
                  <span className="text-blue-400">${adSpend.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="1000"
                  value={adSpend}
                  onChange={(e) => setAdSpend(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
              </div>

              {/* Slider 2: Target ROAS */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>Target ROAS Multiple:</span>
                  <span className="text-purple-400">{avgRoas}x ROAS</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="0.1"
                  value={avgRoas}
                  onChange={(e) => setAvgRoas(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
                />
              </div>
            </div>

            {/* Result Display Box */}
            <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 text-white space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-slate-400 font-medium">Estimated Gross Sales</span>
                  <div className="text-2xl sm:text-3xl font-extrabold font-poppins text-emerald-400 mt-1">
                    ${estimatedRevenue.toLocaleString()}
                  </div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Estimated Net Return</span>
                  <div className="text-2xl sm:text-3xl font-extrabold font-poppins text-cyan-400 mt-1">
                    ${estimatedProfit.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Based on 500+ client benchmarks</span>
                </div>
                <button
                  onClick={onOpenAuditModal}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all"
                >
                  Lock In This Strategy
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
