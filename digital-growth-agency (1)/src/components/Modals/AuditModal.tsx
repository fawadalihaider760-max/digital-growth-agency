import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('Increase Sales & ROAS');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`relative w-full max-w-lg rounded-3xl p-6 sm:p-8 border shadow-2xl my-8 ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-800/20 transition-colors"
            aria-label="Close Audit Modal"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>

          {submitted ? (
            <div className="py-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-poppins">Audit Request Submitted!</h3>
              <p className={`text-xs max-w-sm mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                Our technical SEO and PPC team is analyzing <strong>{websiteUrl || 'your website'}</strong>. We will email your free 30-page PDF report to <strong>{email}</strong> within 24 hours.
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-3 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-all"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Free Strategy Session</span>
              </div>

              <div>
                <h2 className="text-2xl font-bold font-poppins leading-tight">
                  Get Your Free Digital Marketing Audit ($750 Value)
                </h2>
                <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Discover your technical SEO bugs, ad waste gaps, and conversion bottlenecks with zero obligation.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold">Your Website URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://yourbrand.com"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Smith"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Work Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold">Primary Goal</label>
                  <select
                    value={primaryGoal}
                    onChange={(e) => setPrimaryGoal(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
                      darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  >
                    <option value="Increase Sales & ROAS">Increase Sales & Ad ROAS</option>
                    <option value="Rank #1 on Google SEO">Rank #1 on Google SEO</option>
                    <option value="Generate B2B Inbound Leads">Generate B2B Inbound Leads</option>
                    <option value="Redesign High-Speed Website">Redesign High-Speed Website</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Analyzing Website Infrastructure...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Generate My Audit Report</span>
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Strict privacy guarantee. No spam or pushy sales calls.</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
