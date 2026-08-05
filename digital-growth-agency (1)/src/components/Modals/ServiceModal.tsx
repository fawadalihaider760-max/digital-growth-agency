import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Layers, Sparkles, ArrowRight } from 'lucide-react';
import { Service } from '../../types';

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose, darkMode, onOpenAuditModal }) => {
  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-3xl rounded-3xl p-6 sm:p-10 border shadow-2xl my-8 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-800/20 transition-colors"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>

          <div className="space-y-6">
            
            {/* Header Badge */}
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {service.category}
              </span>
              <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
                {service.avgRoi}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins leading-tight">
              {service.title}
            </h2>

            {/* Full Description */}
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              {service.fullDesc}
            </p>

            {/* Core Benefits */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-blue-400">
                Key Strategic Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.benefits.map((b, i) => (
                  <div key={i} className={`p-3 rounded-xl border flex items-center gap-2.5 text-xs font-medium ${
                    darkMode ? 'bg-slate-800/60 border-slate-700/60' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables List */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-purple-400">
                Exact Service Deliverables
              </h3>
              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100/70 border-slate-200'
              }`}>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {service.deliverables.map((del, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span className={darkMode ? 'text-slate-200' : 'text-slate-800'}>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
              <span className="text-xs text-slate-400">
                Ready to implement this service for your business?
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuditModal();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Customized Proposal</span>
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
