import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle, ArrowRight, Layers } from 'lucide-react';
import { PROCESS_STEPS } from '../data/agencyData';

interface ProcessProps {
  darkMode: boolean;
}

export const Process: React.FC<ProcessProps> = ({ darkMode }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="process" className={`py-24 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Structured Growth Framework</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Our 5-Step <span className="gradient-text">Growth Methodology</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            A systematic, predictable process tested across 500+ successful client campaigns.
          </p>
        </div>

        {/* Desktop Horizontal Interactive Timeline Steps */}
        <div className="hidden lg:grid grid-cols-5 gap-4 mb-12">
          {PROCESS_STEPS.map((item, idx) => (
            <button
              key={item.step}
              onClick={() => setActiveStep(idx)}
              className={`p-5 rounded-2xl text-left border transition-all duration-300 relative ${
                activeStep === idx
                  ? 'bg-gradient-to-tr from-blue-600 to-purple-600 text-white border-transparent shadow-xl shadow-blue-600/20 scale-105'
                  : darkMode
                    ? 'glass-card border-slate-800 text-slate-300 hover:border-slate-700'
                    : 'glass-card-light border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                  activeStep === idx ? 'bg-white/20 text-white' : 'bg-blue-500/10 text-blue-400'
                }`}>
                  STEP {item.step}
                </span>
                {activeStep === idx && <Sparkles className="w-4 h-4 text-amber-300" />}
              </div>
              <h3 className="font-poppins font-bold text-sm tracking-tight">{item.title}</h3>
            </button>
          ))}
        </div>

        {/* Selected Active Step Detailed Inspection Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className={`p-8 sm:p-12 rounded-3xl border ${
            darkMode ? 'glass-panel border-slate-800 shadow-2xl' : 'glass-panel-light border-slate-200 shadow-xl'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-mono text-xs font-bold border border-blue-500/20">
                <span>PHASE {PROCESS_STEPS[activeStep].step} OF 05</span>
              </div>
              <h3 className={`text-2xl sm:text-3xl font-extrabold font-poppins ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {PROCESS_STEPS[activeStep].title}
              </h3>
              <p className={`text-base leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {PROCESS_STEPS[activeStep].desc}
              </p>

              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-white border-slate-200'
              }`}>
                <div className="flex items-center gap-2 font-semibold text-xs text-blue-400 uppercase tracking-wider mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Key Phase Deliverable</span>
                </div>
                <div className={`text-sm font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  {PROCESS_STEPS[activeStep].deliverable}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-blue-500/20">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white flex items-center justify-center text-3xl font-extrabold font-mono shadow-xl shadow-blue-600/30 mb-4">
                {PROCESS_STEPS[activeStep].step}
              </div>
              <span className={`text-xs font-semibold uppercase tracking-wider text-center ${
                darkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Systematic Execution
              </span>
            </div>

          </div>
        </motion.div>

        {/* Mobile Vertical Timeline Stack */}
        <div className="lg:hidden mt-8 space-y-4">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`p-6 rounded-2xl border ${
                darkMode ? 'glass-card border-slate-800' : 'glass-card-light border-slate-200'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-7 rounded-lg bg-blue-600 text-white text-xs font-bold font-mono flex items-center justify-center">
                  {item.step}
                </span>
                <h4 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {item.title}
                </h4>
              </div>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
