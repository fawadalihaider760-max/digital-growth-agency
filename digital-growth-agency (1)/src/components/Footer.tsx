import React, { useState } from 'react';
import { TrendingUp, Mail, Send, CheckCircle2, Heart } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  onOpenAuditModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, onOpenAuditModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className={`border-t transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-300' : 'bg-slate-900 border-slate-800 text-slate-300'
    }`}>
      
      {/* Top Newsletter CTA Strip */}
      <div className="border-b border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-2">
              <h3 className="text-2xl font-bold font-poppins text-white">
                Subscribe to Our Weekly Growth Digest
              </h3>
              <p className="text-xs text-slate-400 max-w-lg">
                Get battle-tested SEO algorithms, ad creative hooks, and conversion strategies delivered straight to your inbox every Tuesday. No spam.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2 border border-emerald-500/30">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Success! You are now subscribed to Digital Growth Digest.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your business email..."
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full pl-10 pr-3 py-3 rounded-xl text-xs bg-slate-900 border border-slate-700 text-white placeholder-slate-400 outline-none focus:border-blue-500 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:brightness-110 transition-all shrink-0 flex items-center gap-1.5"
                  >
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                </div>
              </div>
              <span className="font-poppins font-bold text-lg text-white">
                DIGITAL<span className="text-blue-500">GROWTH</span>
              </span>
            </a>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Digital Growth Agency is a premier data-driven marketing agency helping Startups, E-commerce Brands, and Enterprise companies scale revenue with precision SEO, PPC, and CRO engineering.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { name: 'Facebook', icon: 'fa-brands fa-facebook-f', href: '#' },
                { name: 'Twitter', icon: 'fa-brands fa-x-twitter', href: '#' },
                { name: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', href: '#' },
                { name: 'Instagram', icon: 'fa-brands fa-instagram', href: '#' },
                { name: 'YouTube', icon: 'fa-brands fa-youtube', href: '#' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all"
                  aria-label={social.name}
                >
                  <i className={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-poppins text-white uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#about" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#why-us" className="hover:text-blue-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#process" className="hover:text-blue-400 transition-colors">Our Methodology</a></li>
              <li><a href="#portfolio" className="hover:text-blue-400 transition-colors">Case Studies</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing Plans</a></li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-poppins text-white uppercase tracking-wider">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Search Engine Optimization</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Google Ads & PPC</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Meta & Instagram Ads</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Web Development</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Email & SMS Flows</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Brand & Content Strategy</a></li>
            </ul>
          </div>

          {/* Legal & Certifications */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold font-poppins text-white uppercase tracking-wider">
              Certifications
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-google text-rose-500" />
                <span>Google Premier Partner</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-meta text-blue-500" />
                <span>Meta Certified Partner</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-hubspot text-orange-500" />
                <span>HubSpot Agency Partner</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fa-brands fa-shopify text-emerald-500" />
                <span>Shopify Plus Experts</span>
              </li>
            </ul>

            <div className="pt-3">
              <button
                onClick={onOpenAuditModal}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all"
              >
                Request Marketing Audit
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-12 mt-12 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Digital Growth Agency Inc. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#faq" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#faq" className="hover:text-slate-300">Terms of Service</a>
            <a href="#faq" className="hover:text-slate-300">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
