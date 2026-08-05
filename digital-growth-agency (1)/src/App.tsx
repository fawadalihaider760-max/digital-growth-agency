import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Faq } from './components/Faq';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

import { FloatingChat } from './components/FloatingChat';
import { NewsletterPopup } from './components/NewsletterPopup';
import { CookieConsent } from './components/CookieConsent';
import { BackToTop } from './components/BackToTop';

import { ServiceModal } from './components/Modals/ServiceModal';
import { PortfolioModal } from './components/Modals/PortfolioModal';
import { BlogModal } from './components/Modals/BlogModal';
import { AuditModal } from './components/Modals/AuditModal';
import { SearchModal } from './components/Modals/SearchModal';

import { Service, PortfolioItem, BlogPost } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  
  // Modals state
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState<boolean>(false);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);

  // Sync dark mode class to html document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300 ${
      darkMode ? 'bg-[#0F172A] text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Immersive UI Ambient Glow Blurs */}
      {darkMode && (
        <>
          <div className="glow glow-1 top-[-100px] left-[-100px] opacity-30 pointer-events-none fixed" />
          <div className="glow glow-2 top-[30%] right-[-100px] opacity-25 pointer-events-none fixed" />
          <div className="glow glow-3 bottom-[-100px] left-[20%] opacity-20 pointer-events-none fixed" />
        </>
      )}

      {/* Sticky Header Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAuditModal={() => setAuditModalOpen(true)}
        onOpenSearchModal={() => setSearchModalOpen(true)}
      />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          darkMode={darkMode}
          onOpenAuditModal={() => setAuditModalOpen(true)}
        />

        {/* 2. About Us */}
        <AboutUs darkMode={darkMode} />

        {/* 3. Our Services */}
        <Services
          darkMode={darkMode}
          onSelectService={(service) => setSelectedService(service)}
        />

        {/* 4. Why Choose Us */}
        <WhyChooseUs darkMode={darkMode} />

        {/* 5. Our Process */}
        <Process darkMode={darkMode} />

        {/* 6. Portfolio */}
        <Portfolio
          darkMode={darkMode}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 7. Testimonials */}
        <Testimonials darkMode={darkMode} />

        {/* 8. Pricing Plans */}
        <Pricing
          darkMode={darkMode}
          onOpenAuditModal={() => setAuditModalOpen(true)}
        />

        {/* 9. FAQ */}
        <Faq darkMode={darkMode} />

        {/* 10. Blog Section */}
        <Blog
          darkMode={darkMode}
          onSelectPost={(post) => setSelectedPost(post)}
        />

        {/* 11. Contact Section */}
        <Contact darkMode={darkMode} />
      </main>

      {/* 12. Footer */}
      <Footer
        darkMode={darkMode}
        onOpenAuditModal={() => setAuditModalOpen(true)}
      />

      {/* Interactive Floating Widgets & Utilities */}
      <FloatingChat
        darkMode={darkMode}
        onOpenAuditModal={() => setAuditModalOpen(true)}
      />
      <NewsletterPopup darkMode={darkMode} />
      <CookieConsent />
      <BackToTop />

      {/* Dialog Modals */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        darkMode={darkMode}
        onOpenAuditModal={() => setAuditModalOpen(true)}
      />

      <PortfolioModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        darkMode={darkMode}
        onOpenAuditModal={() => setAuditModalOpen(true)}
      />

      <BlogModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
        darkMode={darkMode}
      />

      <AuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        darkMode={darkMode}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        darkMode={darkMode}
        onSelectService={(service) => setSelectedService(service)}
        onSelectProject={(project) => setSelectedProject(project)}
        onSelectPost={(post) => setSelectedPost(post)}
      />

    </div>
  );
}
