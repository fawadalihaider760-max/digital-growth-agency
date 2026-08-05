import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Target, 
  Share2, 
  Megaphone, 
  Code, 
  FileText, 
  Mail, 
  Compass, 
  Video, 
  ArrowRight,
  Sparkles,
  Check
} from 'lucide-react';
import { SERVICES_DATA } from '../data/agencyData';
import { Service } from '../types';

interface ServicesProps {
  darkMode: boolean;
  onSelectService: (service: Service) => void;
}

const iconMap: { [key: string]: React.ReactNode } = {
  Search: <Search className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Share2: <Share2 className="w-6 h-6" />,
  Megaphone: <Megaphone className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  Mail: <Mail className="w-6 h-6" />,
  Compass: <Compass className="w-6 h-6" />,
  Video: <Video className="w-6 h-6" />
};

export const Services: React.FC<ServicesProps> = ({ darkMode, onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Paid Advertising', 'Search & Organic', 'Brand & Content', 'Development & Tech', 'Retention & Direct'];

  const filteredServices = activeCategory === 'All'
    ? SERVICES_DATA
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  return (
    <section id="services" className={`py-24 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-purple-500/10 text-purple-500 border border-purple-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>High-Performance Marketing Solutions</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Our Core <span className="gradient-text">Growth Services</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            End-to-end digital marketing solutions engineered to attract, convert, and retain your ideal customers at maximum profitability.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-blue-500/20 scale-105'
                  : darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid (9 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? 'glass-card border-slate-800 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/10'
                  : 'glass-card-light border-slate-200 hover:border-slate-300 hover:shadow-xl'
              }`}
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex items-center justify-center text-blue-500 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 shadow-md">
                    {iconMap[service.icon] || <Search className="w-6 h-6" />}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {service.avgRoi}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`text-xl font-bold font-poppins mb-3 group-hover:text-blue-500 transition-colors ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className={`text-sm leading-relaxed mb-6 ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  {service.shortDesc}
                </p>

                {/* Quick Benefit Bullets */}
                <ul className="space-y-2 mb-8">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs font-medium">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                id={`learn-more-${service.id}`}
                onClick={() => onSelectService(service)}
                className={`w-full py-3 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white border border-slate-700'
                    : 'bg-slate-100 hover:bg-blue-600 text-slate-800 hover:text-white border border-slate-200'
                }`}
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
