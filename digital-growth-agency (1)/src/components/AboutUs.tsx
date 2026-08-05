import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Target, Compass, Award, Users, TrendingUp, Trophy, CheckCircle, Sparkles } from 'lucide-react';
import { AGENCY_STATS } from '../data/agencyData';

interface AboutUsProps {
  darkMode: boolean;
}

export const AboutUs: React.FC<AboutUsProps> = ({ darkMode }) => {
  const [counts, setCounts] = useState<{ [key: number]: number }>({ 0: 0, 1: 0, 2: 0, 3: 0 });

  useEffect(() => {
    // Simple counter animation trigger
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    const timer = setInterval(() => {
      setCounts(prev => {
        const next = { ...prev };
        AGENCY_STATS.forEach((stat, idx) => {
          if ((next[idx] || 0) < stat.value) {
            const increment = Math.ceil(stat.value / steps);
            next[idx] = Math.min(stat.value, (next[idx] || 0) + increment);
          }
        });
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className={`py-24 relative ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Digital Growth Agency</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            We Are Driven by <span className="gradient-text">Data, Creativity & ROI</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Founded by veteran digital marketers and software engineers, Digital Growth Agency was built to eliminate opaque marketing retainers and deliver real, measurable revenue growth.
          </p>
        </div>

        {/* Story, Mission & Vision Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          
          {/* Mission Card */}
          <motion.div
            whileHover={{ y: -6 }}
            className={`p-8 rounded-3xl border transition-all ${
              darkMode ? 'glass-card border-slate-800' : 'glass-card-light border-slate-200'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/20">
              <Target className="w-7 h-7" />
            </div>
            <h3 className={`text-xl font-bold font-poppins mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Our Mission
            </h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              To empower ambitious businesses with high-converting digital marketing strategies, cutting-edge AI ad tech, and transparent campaign execution that guarantees profitable growth.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-medium">
              <li className="flex items-center gap-2 text-blue-400">
                <CheckCircle className="w-4 h-4 text-blue-500" />
                <span>Zero vanity metrics—100% ROI focused</span>
              </li>
              <li className="flex items-center gap-2 text-blue-400">
                <CheckCircle className="w-4 h-4 text-blue-500" />
                <span>Transparent revenue attribution</span>
              </li>
            </ul>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            whileHover={{ y: -6 }}
            className={`p-8 rounded-3xl border transition-all ${
              darkMode ? 'glass-card border-slate-800' : 'glass-card-light border-slate-200'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-purple-500/20">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className={`text-xl font-bold font-poppins mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Our Vision
            </h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              To become the world’s most trusted growth partner for scaling companies by bridging performance engineering, creative storytelling, and advanced search intelligence.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-medium">
              <li className="flex items-center gap-2 text-purple-400">
                <CheckCircle className="w-4 h-4 text-purple-500" />
                <span>Global multi-market scale</span>
              </li>
              <li className="flex items-center gap-2 text-purple-400">
                <CheckCircle className="w-4 h-4 text-purple-500" />
                <span>Omnichannel audience dominance</span>
              </li>
            </ul>
          </motion.div>

          {/* Core Ethos Card */}
          <motion.div
            whileHover={{ y: -6 }}
            className={`p-8 rounded-3xl border transition-all md:col-span-2 lg:col-span-1 ${
              darkMode ? 'glass-card border-slate-800' : 'glass-card-light border-slate-200'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-500 flex items-center justify-center text-white mb-6 shadow-lg shadow-cyan-500/20">
              <Award className="w-7 h-7" />
            </div>
            <h3 className={`text-xl font-bold font-poppins mb-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Why Clients Stay
            </h3>
            <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              With a 98% client retention rate, our partners stay because we deliver continuous revenue compound growth, sub-2 hour communication, and relentless campaign optimization.
            </p>
            <ul className="mt-6 space-y-2 text-xs font-medium">
              <li className="flex items-center gap-2 text-cyan-400">
                <CheckCircle className="w-4 h-4 text-cyan-500" />
                <span>98% Multi-Year Client Retention</span>
              </li>
              <li className="flex items-center gap-2 text-cyan-400">
                <CheckCircle className="w-4 h-4 text-cyan-500" />
                <span>Dedicated senior team per account</span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Animated Statistics Counters */}
        <div className={`rounded-3xl p-8 sm:p-12 border ${
          darkMode 
            ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-slate-800 shadow-2xl' 
            : 'bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 border-blue-100 shadow-lg'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {AGENCY_STATS.map((stat, idx) => {
              const IconComp = idx === 0 ? Users : idx === 1 ? Award : idx === 2 ? TrendingUp : Trophy;
              return (
                <div key={idx} className="space-y-2">
                  <div className="inline-flex p-3 rounded-2xl bg-blue-500/10 text-blue-500 mb-2">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {stat.prefix || ''}{counts[idx] || 0}{stat.suffix}
                  </div>
                  <div className={`text-xs sm:text-sm font-semibold tracking-wide uppercase ${
                    darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
