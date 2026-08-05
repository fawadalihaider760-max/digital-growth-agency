import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ExternalLink, TrendingUp, Filter, CheckCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/agencyData';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  darkMode: boolean;
  onSelectProject: (project: PortfolioItem) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ darkMode, onSelectProject }) => {
  const [activeIndustry, setActiveIndustry] = useState<string>('All');

  const industries = ['All', 'E-commerce', 'SaaS', 'Local Business', 'Startup', 'B2B'];

  const filteredProjects = activeIndustry === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(p => p.industry === activeIndustry);

  return (
    <section id="portfolio" className={`py-24 relative ${darkMode ? 'bg-slate-900/60' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proven Case Studies</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Our Featured <span className="gradient-text">Growth Portfolio</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Explore real client campaigns and measurable revenue results achieved across diverse industries.
          </p>
        </div>

        {/* Industry Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setActiveIndustry(ind)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeIndustry === ind
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md scale-105'
                  : darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              onClick={() => onSelectProject(project)}
              className={`group cursor-pointer rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between ${
                darkMode
                  ? 'glass-card border-slate-800 hover:border-slate-700 hover:shadow-2xl hover:shadow-blue-500/10'
                  : 'glass-card-light border-slate-200 hover:border-slate-300 hover:shadow-xl'
              }`}
            >
              {/* Image Container with Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80" />
                
                {/* Industry Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-blue-600/90 text-white backdrop-blur-md shadow-md">
                    {project.industry}
                  </span>
                </div>

                {/* Hover CTA Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-2 rounded-full bg-white/20 text-white backdrop-blur-md">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>

                {/* Client Name Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                    {project.client}
                  </span>
                  <h3 className="text-lg font-bold font-poppins text-white leading-snug line-clamp-1">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Content Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                
                {/* Services Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.services.map((s, i) => (
                    <span
                      key={i}
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-md ${
                        darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Key Metrics Grid */}
                <div className={`grid grid-cols-3 gap-2 p-3 rounded-2xl border ${
                  darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-100/70 border-slate-200'
                }`}>
                  {project.results.map((r, i) => (
                    <div key={i} className="text-center">
                      <div className="text-sm font-extrabold font-poppins text-blue-500">
                        {r.metric}
                      </div>
                      <div className="text-[9px] font-medium text-slate-400 leading-tight">
                        {r.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-blue-500 group-hover:text-blue-400">
                  <span>View Case Study Breakdown</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
