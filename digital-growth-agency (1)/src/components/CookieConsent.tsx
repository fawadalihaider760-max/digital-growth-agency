import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Check, X } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('dga_cookie_consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('dga_cookie_consent', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('dga_cookie_consent', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="fixed bottom-6 left-6 z-40 max-w-md w-[calc(100%-3rem)] p-5 rounded-2xl bg-slate-900/95 border border-slate-800 text-white shadow-2xl backdrop-blur-md"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 shrink-0">
            <Shield className="w-5 h-5" />
          </div>
          <div className="space-y-3">
            <h4 className="font-poppins font-bold text-xs">We Value Your Privacy</h4>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              We use essential cookies and analytics to enhance your site navigation, measure campaign performance, and deliver personalized growth insights.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleAccept}
                className="px-4 py-2 rounded-xl text-[11px] font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow"
              >
                Accept All Cookies
              </button>
              <button
                onClick={handleDecline}
                className="px-3 py-2 rounded-xl text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all border border-slate-700"
              >
                Decline Optional
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
