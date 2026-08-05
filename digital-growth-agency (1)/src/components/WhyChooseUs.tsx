import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  BarChart2, 
  Target, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/agencyData';

interface WhyChooseUsProps {
  darkMode: boolean;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Award: <Award className="w-6 h-6" />,
  DollarSign: <DollarSign className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  BarChart2: <BarChart2 className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />
};

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ darkMode }) => {
  return (
    <section id="why-us" className={`py-24 relative ${darkMode ? 'bg-slate-900/60' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Agency Difference</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Why 500+ Brands Choose <span className="gradient-text">Digital Growth Agency</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            We bridge deep technical engineering with creative growth marketing to deliver quantifiable business performance.
          </p>
        </div>

        {/* Feature Cards Grid (6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -6 }}
              className={`p-8 rounded-3xl border transition-all duration-300 ${
                darkMode
                  ? 'glass-card border-slate-800 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5'
                  : 'glass-card-light border-slate-200 hover:border-blue-500/30 hover:shadow-lg'
              }`}
            >
              {/* Feature Icon */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-500 p-0.5 mb-6 shadow-md">
                <div className={`w-full h-full rounded-[14px] flex items-center justify-center text-blue-400 ${
                  darkMode ? 'bg-slate-900' : 'bg-white'
                }`}>
                  {iconMap[item.icon]}
                </div>
              </div>

              {/* Title */}
              <h3 className={`text-xl font-bold font-poppins mb-3 ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {item.title}
              </h3>

              {/* Short Description */}
              <p className={`text-sm leading-relaxed mb-4 ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {item.desc}
              </p>

              {/* Detailed Highlight */}
              <div className={`pt-4 border-t text-xs font-medium flex items-start gap-2 ${
                darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-600'
              }`}>
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item.detail}</span>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
