import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin,
  Clock, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  MessageSquare,
  ShieldCheck,
  Building,
  User,
  DollarSign
} from 'lucide-react';
import { LeadFormData } from '../types';

interface ContactProps {
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState<LeadFormData>({
    name: 'Fawad Ali',
    email: 'fawadalihaider760@gmail.com',
    phone: '03070881141',
    service: 'SEO',
    budget: '$300 - $1500 / mo',
    website: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please complete all required fields (Name, Email, Message).');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className={`py-24 relative ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Let's Discuss Your Growth Strategy</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Ready to Scale Your <span className="gradient-text">Revenue?</span>
          </h2>
          <p className={`text-base sm:text-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Schedule your free 30-minute growth consultation or drop us a line below. Our directors respond within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Business Info & Interactive Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className={`p-8 rounded-3xl border ${
              darkMode ? 'glass-card border-slate-800' : 'glass-card-light border-slate-200'
            }`}>
              <h3 className={`text-2xl font-bold font-poppins mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Get In Touch
              </h3>

              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-500 flex items-center justify-center shrink-0 border border-blue-500/20">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Headquarters</h4>
                    <p className={`text-xs mt-0.5 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      Peshawar Road, Awan Town, Qasimabad<br />Rawalpindi, Pakistan
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-600/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Email Us</h4>
                    <a href="mailto:hello@digitalgrowthagency.com" className="text-xs text-blue-400 hover:underline font-medium">
                      hello@digitalgrowthagency.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/20">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Call Direct</h4>
                    <a href="tel:+18005554769" className="text-xs text-blue-400 hover:underline font-medium">
                      +1 (800) 555-4769
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Business Hours</h4>
                    <p className={`text-xs mt-0.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      Monday – Friday: 8:00 AM – 6:00 PM PST<br />Weekend Support: Dedicated Client Slack
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map Mock representation */}
            <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-xl h-64 relative group">
              <iframe
                title="San Francisco HQ Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.83543450937!2d-122.4194155!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1650000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-white text-[11px] font-semibold flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                <span>San Francisco HQ</span>
              </div>
            </div>
          </div>

          {/* Right Side: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 sm:p-10 rounded-3xl border shadow-2xl relative ${
              darkMode ? 'glass-panel border-slate-800' : 'glass-panel-light border-slate-200'
            }`}>
              
              {submitted ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className={`text-2xl font-bold font-poppins ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Thank You, {formData.name}!
                  </h3>
                  <p className={`text-sm max-w-md mx-auto ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    Your growth consultation request has been received. Our senior marketing director will review your site and email you within 2 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-all"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className={`text-2xl font-bold font-poppins mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Start Your Campaign Strategy
                    </h3>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Fill out the form below for a custom growth proposal and audit.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 text-xs border border-rose-500/20">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-xl text-xs border outline-none transition-all ${
                            darkMode
                              ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500'
                              : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Business Email *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="john@company.com"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-xl text-xs border outline-none transition-all ${
                            darkMode
                              ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500'
                              : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-xl text-xs border outline-none transition-all ${
                            darkMode
                              ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500'
                              : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Website */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Website URL
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="url"
                          name="website"
                          placeholder="https://yourcompany.com"
                          value={formData.website}
                          onChange={handleChange}
                          className={`w-full pl-10 pr-3 py-2.5 rounded-xl text-xs border outline-none transition-all ${
                            darkMode
                              ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500'
                              : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Primary Service Needed
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs border outline-none ${
                          darkMode
                            ? 'bg-slate-800 border-slate-700 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      >
                        <option value="SEO">Search Engine Optimization (SEO)</option>
                        <option value="Google Ads">Google Ads & PPC</option>
                        <option value="Social Media Marketing">Social Media Marketing</option>
                        <option value="Facebook Ads">Facebook & Instagram Ads</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Content Marketing">Content Marketing</option>
                        <option value="Email Marketing">Email Marketing</option>
                        <option value="Branding">Brand Strategy</option>
                        <option value="Video Marketing">Video Marketing</option>
                      </select>
                    </div>

                    {/* Budget */}
                    <div className="space-y-1.5">
                      <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        Monthly Ad Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`w-full px-3 py-2.5 rounded-xl text-xs border outline-none ${
                          darkMode
                            ? 'bg-slate-800 border-slate-700 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        }`}
                      >
                        <option value="$1,500 - $2,500 / mo">$1,500 - $2,500 / mo</option>
                        <option value="$2,500 - $5,000 / mo">$2,500 - $5,000 / mo</option>
                        <option value="$5,000 - $15,000 / mo">$5,000 - $15,000 / mo</option>
                        <option value="$15,000+ / mo">$15,000+ / mo</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className={`text-xs font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Project Details & Revenue Goals *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your target goals, timeline, and current marketing challenges..."
                      value={formData.message}
                      onChange={handleChange}
                      className={`w-full p-3 rounded-xl text-xs border outline-none transition-all ${
                        darkMode
                          ? 'bg-slate-800 border-slate-700 text-white focus:border-blue-500'
                          : 'bg-white border-slate-200 text-slate-900 focus:border-blue-500'
                      }`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 shadow-lg shadow-blue-600/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Processing Proposal Request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Strategy Request</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
