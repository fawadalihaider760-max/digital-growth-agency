import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Share2, Sparkles } from 'lucide-react';
import { BlogPost } from '../../types';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
  darkMode: boolean;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose, darkMode }) => {
  if (!post) return null;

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
            className="absolute top-6 right-6 p-2 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white transition-colors z-10"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-6">
            
            {/* Header Image */}
            <div className="relative h-64 rounded-2xl overflow-hidden -mx-6 -mt-6 sm:-mx-10 sm:-mt-10 mb-6">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white">
                  {post.category}
                </span>
                <h2 className="text-2xl font-bold font-poppins text-white">{post.title}</h2>
              </div>
            </div>

            {/* Author & Meta */}
            <div className="flex items-center justify-between py-3 border-y border-slate-800 text-xs">
              <div className="flex items-center gap-3">
                <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <div className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {post.author.name}
                  </div>
                  <div className="text-[10px] text-slate-400">{post.author.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-400 text-xs">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div
              className={`prose prose-sm max-w-none space-y-4 leading-relaxed ${
                darkMode ? 'text-slate-300 prose-headings:text-white prose-strong:text-white' : 'text-slate-700 prose-headings:text-slate-900'
              }`}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="flex items-center gap-2 pt-4">
              <span className="text-xs text-slate-400 font-medium">Tags:</span>
              {post.tags.map((t, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  #{t}
                </span>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
