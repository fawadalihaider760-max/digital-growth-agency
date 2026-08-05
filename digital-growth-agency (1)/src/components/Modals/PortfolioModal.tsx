import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, Award, Quote, Sparkles, CheckCircle } from 'lucide-react';
import { PortfolioItem } from '../../types';

interface PortfolioModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ project, onClose, darkMode, onOpenAuditModal }) => {
  if (!project) return null;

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
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-950/50 hover:bg-slate-950 text-white transition-colors z-10"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-6">
            
            {/* Header Image */}
            <div className="relative h-64 rounded-2xl overflow-hidden -mx-6 -mt-6 sm:-mx-10 sm:-mt-10 mb-6">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white">
                  {project.industry} Case Study
                </span>
                <h2 className="text-2xl font-bold font-poppins text-white">{project.title}</h2>
                <div className="text-xs text-cyan-400 font-mono">Client: {project.client}</div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/30 text-center">
              {project.results.map((r, i) => (
                <div key={i}>
                  <div className="text-2xl font-extrabold font-poppins text-cyan-400">{r.metric}</div>
                  <div className="text-[10px] font-medium text-slate-300 uppercase tracking-wider">{r.label}</div>
                </div>
              ))}
            </div>

            {/* Challenge & Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}>
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-rose-400 mb-2">
                  The Challenge
                </h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {project.challenge}
                </p>
              </div>

              <div className={`p-5 rounded-2xl border ${
                darkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}>
                <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-emerald-400 mb-2">
                  Our Execution & Solution
                </h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Testimonial Quote if available */}
            {project.testimonial && (
              <div className={`p-5 rounded-2xl border italic relative ${
                darkMode ? 'bg-purple-950/20 border-purple-500/30 text-purple-200' : 'bg-purple-50 border-purple-200 text-purple-900'
              }`}>
                <Quote className="w-8 h-8 text-purple-500/20 absolute top-3 right-3" />
                <p className="text-xs mb-3">"{project.testimonial.quote}"</p>
                <div className="text-[11px] font-bold not-italic font-poppins">
                  — {project.testimonial.author}, <span className="text-purple-400">{project.testimonial.role}</span>
                </div>
              </div>
            )}

            {/* Footer Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
              <span className="text-xs text-slate-400">
                Want similar campaign results for your company?
              </span>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuditModal();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Schedule Similar Campaign</span>
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
