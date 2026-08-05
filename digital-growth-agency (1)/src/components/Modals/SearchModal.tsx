import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, FileText, Target, BookOpen, HelpCircle } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_DATA, BLOG_POSTS, FAQ_DATA } from '../../data/agencyData';
import { Service, PortfolioItem, BlogPost } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  onSelectService: (service: Service) => void;
  onSelectProject: (project: PortfolioItem) => void;
  onSelectPost: (post: BlogPost) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  onSelectService,
  onSelectProject,
  onSelectPost
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingServices = q ? SERVICES_DATA.filter(s => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)) : [];
  const matchingProjects = q ? PORTFOLIO_DATA.filter(p => p.title.toLowerCase().includes(q) || p.client.toLowerCase().includes(q) || p.industry.toLowerCase().includes(q)) : [];
  const matchingPosts = q ? BLOG_POSTS.filter(b => b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q)) : [];
  const matchingFaqs = q ? FAQ_DATA.filter(f => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) : [];

  const totalResults = matchingServices.length + matchingProjects.length + matchingPosts.length + matchingFaqs.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className={`relative w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Top Search Input */}
          <div className="p-4 border-b border-slate-800 flex items-center gap-3">
            <Search className="w-5 h-5 text-blue-500 shrink-0" />
            <input
              type="text"
              autoFocus
              placeholder="Search services, case studies, blog strategy articles, FAQs..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm border-none outline-none placeholder-slate-400"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-slate-800/20 text-slate-400"
              aria-label="Close Search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Results Body */}
          <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
            {!q ? (
              <div className="text-center py-10 space-y-3">
                <p className="text-xs text-slate-400 font-medium">Type anything to search across Digital Growth Agency</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {['SEO', 'Google Ads', 'E-commerce', 'Klaviyo', 'Pricing'].map(keyword => (
                    <button
                      key={keyword}
                      onClick={() => setQuery(keyword)}
                      className={`px-3 py-1 rounded-full text-xs ${
                        darkMode ? 'bg-slate-800 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            ) : totalResults === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                No matching services or articles found for "{query}".
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Services */}
                {matchingServices.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" />
                      <span>Services ({matchingServices.length})</span>
                    </div>
                    {matchingServices.map(s => (
                      <div
                        key={s.id}
                        onClick={() => {
                          onClose();
                          onSelectService(s);
                        }}
                        className={`p-3 rounded-xl cursor-pointer flex items-center justify-between text-xs transition-colors ${
                          darkMode ? 'bg-slate-800/60 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{s.title}</div>
                          <div className="text-[11px] text-slate-400 line-clamp-1">{s.shortDesc}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-blue-500 shrink-0" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Case Studies */}
                {matchingProjects.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Portfolio Case Studies ({matchingProjects.length})</span>
                    </div>
                    {matchingProjects.map(p => (
                      <div
                        key={p.id}
                        onClick={() => {
                          onClose();
                          onSelectProject(p);
                        }}
                        className={`p-3 rounded-xl cursor-pointer flex items-center justify-between text-xs transition-colors ${
                          darkMode ? 'bg-slate-800/60 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{p.title}</div>
                          <div className="text-[11px] text-slate-400">{p.client} — {p.industry}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-purple-500 shrink-0" />
                      </div>
                    ))}
                  </div>
                )}

                {/* Blog Posts */}
                {matchingPosts.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Articles ({matchingPosts.length})</span>
                    </div>
                    {matchingPosts.map(b => (
                      <div
                        key={b.id}
                        onClick={() => {
                          onClose();
                          onSelectPost(b);
                        }}
                        className={`p-3 rounded-xl cursor-pointer flex items-center justify-between text-xs transition-colors ${
                          darkMode ? 'bg-slate-800/60 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <div>
                          <div className="font-bold">{b.title}</div>
                          <div className="text-[11px] text-slate-400">{b.category} • {b.readTime}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-cyan-500 shrink-0" />
                      </div>
                    ))}
                  </div>
                )}

                {/* FAQs */}
                {matchingFaqs.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>FAQs ({matchingFaqs.length})</span>
                    </div>
                    {matchingFaqs.map(f => (
                      <a
                        key={f.id}
                        href="#faq"
                        onClick={onClose}
                        className={`block p-3 rounded-xl text-xs transition-colors ${
                          darkMode ? 'bg-slate-800/60 hover:bg-slate-800' : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <div className="font-bold">{f.question}</div>
                        <div className="text-[11px] text-slate-400 line-clamp-1">{f.answer}</div>
                      </a>
                    ))}
                  </div>
                )}

              </div>
            )}
          </div>

          <div className="p-3 bg-slate-950 text-center text-[10px] text-slate-500 border-t border-slate-800">
            Press ESC or click outside to close
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
