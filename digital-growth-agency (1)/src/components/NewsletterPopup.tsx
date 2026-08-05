import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, BookOpen, Send, CheckCircle2 } from 'lucide-react';

interface NewsletterPopupProps {
  darkMode: boolean;
}

export const NewsletterPopup: React.FC<NewsletterPopupProps> = ({ darkMode }) => {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Show lead magnet modal after 8 seconds if not dismissed previously
    const dismissed = localStorage.getItem('dga_popup_dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    localStorage.setItem('dga_popup_dismissed', 'true');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        handleDismiss();
      }, 3000);
    }
  };

  if (!visible) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className={`relative w-full max-w-lg rounded-3xl p-8 border shadow-2xl overflow-hidden ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800/20 transition-colors"
            aria-label="Close Popup"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-poppins">Playbook Sent!</h3>
              <p className="text-xs text-slate-400">
                We've dispatched the 2026 Growth Playbook PDF directly to <strong>{email}</strong>. Check your inbox!
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Free Growth Resource</span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold font-poppins leading-tight">
                  Download the 2026 Omnichannel Growth Playbook
                </h3>
                <p className={`text-xs mt-2 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Get exclusive access to the 45-page strategy blueprint used by top 1% marketing teams to scale Meta ad ROAS, dominate Google search, and optimize customer LTV.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl text-xs border outline-none ${
                    darkMode
                      ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400 focus:border-blue-500'
                      : 'bg-slate-100 border-slate-200 text-slate-900 placeholder-slate-500 focus:border-blue-500'
                  }`}
                />
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Get Free PDF Download</span>
                </button>
              </form>

              <p className="text-[10px] text-center text-slate-500">
                Instant delivery. We respect your privacy. Unsubscribe anytime.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
