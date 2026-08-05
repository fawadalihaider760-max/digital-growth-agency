import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Search, 
  PhoneCall, 
  TrendingUp,
  Sparkles 
} from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenAuditModal: () => void;
  onOpenSearchModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenAuditModal,
  onOpenSearchModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? darkMode
            ? 'bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-xl py-3'
            : 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
              <div className={`w-full h-full ${darkMode ? 'bg-slate-900' : 'bg-white'} rounded-[10px] flex items-center justify-center`}>
                <TrendingUp className="w-5 h-5 text-blue-500" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-poppins font-bold text-xl leading-none tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                DIGITAL<span className="text-blue-500">GROWTH</span>
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-cyan-500">
                Agency
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Tools: Search, Theme Toggle, CTA */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search Trigger */}
            <button
              id="search-trigger-btn"
              onClick={onOpenSearchModal}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title="Search Services, Articles & Projects"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-amber-400'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Free Audit Button */}
            <button
              id="free-audit-nav-btn"
              onClick={onOpenAuditModal}
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-all duration-300 rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 shadow-md shadow-blue-600/25 hover:shadow-blue-600/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Free Audit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg ${darkMode ? 'text-amber-400 bg-slate-800' : 'text-slate-700 bg-slate-100'}`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg ${darkMode ? 'text-slate-200 bg-slate-800' : 'text-slate-800 bg-slate-100'}`}
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className={`md:hidden mt-4 p-4 rounded-2xl border transition-all duration-300 ${
            darkMode ? 'bg-slate-900/95 border-slate-800 shadow-2xl' : 'bg-white/95 border-slate-200 shadow-xl'
          }`}>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearchModal();
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${
                  darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                }`}
              >
                <Search className="w-4 h-4 text-blue-500" />
                <span>Search Agency Site...</span>
              </button>
              
              <div className="h-px bg-slate-700/50 my-1" />

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    darkMode
                      ? 'text-slate-200 hover:bg-slate-800 hover:text-blue-400'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-blue-600'
                  }`}
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuditModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 text-xs font-semibold text-white uppercase tracking-wider rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Get Free Marketing Audit</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
