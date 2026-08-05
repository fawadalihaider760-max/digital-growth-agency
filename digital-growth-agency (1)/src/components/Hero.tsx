import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp, 
  Star, 
  Play, 
  CheckCircle2, 
  Zap, 
  BarChart3,
  Award,
  Users
} from 'lucide-react';
import { CLIENT_LOGOS } from '../data/agencyData';

interface HeroProps {
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ darkMode, onOpenAuditModal }) => {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden">
      {/* Background Animated Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 via-purple-600/20 to-cyan-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-purple-600/15 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-cyan-500/15 blur-[90px] rounded-full pointer-events-none -z-10" />

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10"
        style={{
          backgroundImage: `radial-gradient(${darkMode ? '#ffffff' : '#0f172a'} 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Action */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Trusted Badge & Immersive Live Indicator */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 flex-wrap justify-center lg:justify-start"
            >
              <div className="floating-badge">
                <div className="dot-green" />
                <span>Trusted by 500+ Businesses</span>
              </div>
              <div className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-blue-600/20 text-cyan-400 border border-blue-500/30">
                Digital Excellence 2026
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Digital Marketing Agency in <span className="gradient-text">RAWALPINDI</span> – Accelerating Future-Ready Brands
              </h1>
              <p className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Data-driven digital marketing strategies that convert visitors into loyal customers. Specializing in SEO, PPC, and high-performance Web Development.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                id="hero-get-audit-btn"
                onClick={onOpenAuditModal}
                className="btn-primary-immersive px-8 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 group w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4" />
                <span>View Our Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenAuditModal}
                className="btn-outline-immersive px-7 py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>Book a Free Audit</span>
              </button>
            </motion.div>

            {/* Value Props Bullet Pills */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-2 text-xs font-medium"
            >
              <div className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>No Long-Term Contracts</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>Google & Meta Certified</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>24/7 Live Looker Dashboard</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Hero Interactive Graphic Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className={`relative rounded-3xl p-6 border shadow-2xl overflow-hidden ${
                darkMode ? 'glass-panel border-slate-700/60' : 'glass-panel-light border-slate-200'
              }`}
            >
              {/* Top Bar Decorative UI */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-700/40 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">digitalgrowth-analytics.v2</span>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/20">
                  <Zap className="w-3 h-3 fill-emerald-400" />
                  <span>Real-Time Campaign Engine</span>
                </div>
              </div>

              {/* Main Metric Card */}
              <div className="bg-slate-950/80 rounded-2xl p-5 border border-slate-800 text-white space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 font-medium">Total Revenue Generated</span>
                    <h3 className="text-3xl font-bold font-poppins text-white mt-1">$4,892,450.00</h3>
                  </div>
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                </div>

                {/* Growth Chart Simulation */}
                <div className="h-32 flex items-end justify-between gap-2 pt-4 border-t border-slate-800">
                  {[
                    { month: 'Jan', val: '40%' },
                    { month: 'Feb', val: '55%' },
                    { month: 'Mar', val: '68%' },
                    { month: 'Apr', val: '80%' },
                    { month: 'May', val: '72%' },
                    { month: 'Jun', val: '95%' },
                    { month: 'Jul', val: '115%' },
                  ].map((bar, i) => (
                    <div key={bar.month} className="flex-1 flex flex-col items-center gap-1.5 group">
                      <div className="w-full bg-slate-800 rounded-t-lg relative overflow-hidden h-24 flex items-end">
                        <motion.div 
                          initial={{ height: 0 }}
                          animate={{ height: bar.val }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          className="w-full bg-gradient-to-t from-blue-600 via-purple-600 to-cyan-400 rounded-t-lg group-hover:brightness-125 transition-all"
                        />
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Badge 1: ROAS */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 bg-slate-900 border border-slate-700 shadow-xl rounded-2xl p-3 flex items-center gap-3 text-white"
              >
                <div className="w-9 h-9 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Avg Campaign ROAS</div>
                  <div className="text-sm font-bold text-white font-poppins">4.2x ROAS</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Organic Growth */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-700 shadow-xl rounded-2xl p-3 flex items-center gap-3 text-white"
              >
                <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Organic Traffic Scale</div>
                  <div className="text-sm font-bold text-emerald-400 font-poppins">+340% Growth</div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Client Logos Continuous Marquee */}
        <div className="mt-20 pt-10 border-t border-slate-800/60">
          <p className="text-center text-xs font-semibold tracking-wider text-slate-500 uppercase mb-8">
            Partnered with high-growth brands across technology, retail, SaaS, and healthcare
          </p>
          <div className="overflow-hidden relative w-full">
            <div className="animate-marquee flex items-center gap-16 whitespace-nowrap">
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((brand, idx) => (
                <div key={idx} className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer">
                  <img src={brand.logo} alt={brand.name} className="h-7 w-7 rounded-lg object-cover" />
                  <span className="font-poppins font-semibold text-sm tracking-wide text-slate-300">
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
