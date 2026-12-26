import React, { useState, useEffect } from 'react';
import { HeroFormalCard } from './components/HeroFormalCard';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState('');
  const [activeTab, setActiveTab] = useState<'hair' | 'bridal' | 'skin' | 'grooming'>('hair');

  const WHATSAPP_DIRECT_LINK =
    'https://wa.me/919958821452?text=Hi,%20I%20would%20like%20to%20book%20an%20appointment';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openBookingFor = (serviceName: string) => {
    setSelectedServiceForModal(serviceName);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F3F4F6] luxury-bg-canvas relative selection:bg-[#B76E79] selection:text-[#0B0B0C]">
      {/* Top Luxury Announcement Bar */}
      <div className="bg-[#0e0e11] border-b border-white/5 py-2 px-4 text-xs font-sans text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[#F7E7CE] font-medium">Open Today: 10:00 AM – 9:00 PM</span>
            <span className="text-gray-600 hidden md:inline">•</span>
            <span className="hidden md:inline">Kataria Market, Sector 37D, Gurugram</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider">
            <a
              href="tel:+919958821452"
              className="hover:text-[#F7E7CE] transition-colors flex items-center gap-1.5"
            >
              <i className="fa-solid fa-phone text-[#B76E79]"></i>
              +91 99588 21452
            </a>
            <span className="text-gray-700">|</span>
            <a
              href={WHATSAPP_DIRECT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
            >
              <i className="fa-brands fa-whatsapp"></i>
              WhatsApp Concierge
            </a>
          </div>
        </div>
      </div>

      {/* 1. Navigation (Sticky Glass Header) */}
      <header
        id="main-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-nav py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Text Logo "BAHOO" (bold) + "Makeover" (light/italic) */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif-luxury font-black text-2xl sm:text-3xl tracking-[0.18em] text-white group-hover:text-[#F7E7CE] transition-colors">
                  BAHOO
                </span>
                <span className="font-serif-luxury italic font-light text-xl sm:text-2xl text-[#B76E79]">
                  Makeover
                </span>
              </div>
              <span className="text-[9px] tracking-[0.35em] text-gray-400 uppercase -mt-1 font-sans">
                Haute Salon • Gurugram
              </span>
            </div>
          </a>

          {/* Middle: Desktop Nav Links (Hidden on mobile, visible on desktop) */}
          <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-[0.2em] font-medium text-gray-300">
            <a
              href="#home"
              className="hover:text-[#F7E7CE] transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B76E79] hover:after:w-full after:transition-all"
            >
              Home
            </a>
            <a
              href="#services"
              className="hover:text-[#F7E7CE] transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B76E79] hover:after:w-full after:transition-all"
            >
              Services
            </a>
            <a
              href="#experience"
              className="hover:text-[#F7E7CE] transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B76E79] hover:after:w-full after:transition-all"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-[#F7E7CE] transition-colors duration-200 py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B76E79] hover:after:w-full after:transition-all"
            >
              Contact
            </a>
          </nav>

          {/* Right: "Book Appointment" Button & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openBookingFor('HD Royal Bridal Makeover')}
              className="btn-rose-gold px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <i className="fa-regular fa-calendar-check"></i>
              <span>Book Appointment</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-white hover:bg-white/10"
              aria-label="Toggle Navigation Menu"
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Slide-out Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden glass-panel border-b border-white/10 px-6 py-6 mt-3 animate-fade-in"
          >
            <div className="flex flex-col space-y-4 text-center uppercase tracking-widest text-sm font-medium">
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-gray-200 hover:text-[#B76E79]"
              >
                Home
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-gray-200 hover:text-[#B76E79]"
              >
                Services
              </a>
              <a
                href="#experience"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-gray-200 hover:text-[#B76E79]"
              >
                Experience
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-gray-200 hover:text-[#B76E79]"
              >
                Location & Contact
              </a>
              <div className="pt-2 border-t border-white/10">
                <a
                  href={WHATSAPP_DIRECT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-green py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold"
                >
                  <i className="fa-brands fa-whatsapp text-lg"></i>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. Hero Section (Formal Presentation Layout) */}
      <section
        id="home"
        className="min-h-screen relative flex items-center pt-28 pb-16 lg:py-0 overflow-hidden"
      >
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-5 w-96 h-96 bg-[#B76E79]/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#F7E7CE]/5 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-7rem)]">
            
            {/* Left Column (Content) */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 z-10">
              
              {/* Formal Location Badge */}
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full glass-card border border-[#B76E79]/30 text-[#F7E7CE] text-xs uppercase tracking-[0.25em] font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]"></span>
                Kataria Market • Sector 37D, Gurugram
              </div>

              {/* H1 Headline */}
              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
                Premium Beauty,{' '}
                <span className="italic font-normal text-[#B76E79]">
                  Redefined
                </span>{' '}
                in Sector 37D.
              </h1>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-gray-300 max-w-2xl font-light leading-relaxed">
                Experience bespoke hair artistry, HD bridal transformations, and advanced dermatological care at Gurugram's premier luxury salon. Located conveniently near BPTP Park Serene & Spacio.
              </p>

              {/* Dual CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {/* Primary CTA: Book via WhatsApp */}
                <a
                  href={WHATSAPP_DIRECT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-green px-7 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold flex items-center gap-2.5 shadow-xl hover:opacity-90 transition-opacity"
                >
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                  <span>Book via WhatsApp</span>
                </a>

                {/* Secondary CTA: View Services */}
                <a
                  href="#services"
                  className="btn-ghost-glass px-7 py-3.5 rounded-full text-sm uppercase tracking-widest font-semibold flex items-center gap-2 hover:border-[#F7E7CE] transition-all"
                >
                  <span>Explore Services</span>
                  <i className="fa-solid fa-arrow-down-long text-xs text-[#B76E79]"></i>
                </a>
              </div>

              {/* Trust Badges Bar */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="flex items-center text-amber-400 gap-1 text-sm font-semibold">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star-half-stroke"></i>
                    <span className="text-white ml-1">4.9</span>
                  </div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">
                    Google Reviews
                  </p>
                </div>

                <div>
                  <div className="text-[#F7E7CE] text-lg font-serif-luxury font-bold">
                    500+
                  </div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider mt-0.5">
                    HD Bridal Looks
                  </p>
                </div>

                <div>
                  <div className="text-emerald-400 text-sm font-semibold flex items-center gap-1.5">
                    <i className="fa-solid fa-shield-virus"></i>
                    <span>100% Sterile</span>
                  </div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">
                    Autoclave Sanitized
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Formal Salon Presentation Card */}
            <div className="lg:col-span-5 flex items-center justify-center relative">
              <HeroFormalCard
                onBookAppointment={() => setIsBookingModalOpen(true)}
                whatsappLink={WHATSAPP_DIRECT_LINK}
              />
            </div>

          </div>
        </div>
      </section>

      {/* 3. Services Showcase (Glass Grid) */}
      <section id="services" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#B76E79] text-xs uppercase tracking-[0.25em] font-medium">
              <i className="fa-solid fa-gem"></i>
              Bespoke Treatments
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Our Signature <span className="italic font-light text-[#B76E79]">Services</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-light">
              Crafted with medical-grade hygiene, international cosmetic houses, and award-winning beauty artisans.
            </p>
          </div>

          {/* Cards Grid: 1 col mobile, 2 cols tablet, 4 cols desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Hair Care & Spa */}
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between text-left group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#B76E79]/15 border border-[#B76E79]/30 flex items-center justify-center text-[#F7E7CE] text-2xl mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-scissors"></i>
                </div>
                <div className="text-xs uppercase tracking-widest text-[#B76E79] font-medium mb-1">
                  Couture Hairdressing
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                  Hair Care & Spa
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                  Volume explosion treatments, styling, and keratin.
                </p>

                {/* Sub-features list */}
                <ul className="space-y-2 text-xs text-gray-400 mb-6 border-t border-white/5 pt-4">
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Volume Keratin & Botox Deep Infusion
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Olaplex Bond Multiplier Spa
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Balayage, Ombre & Global Tones
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openBookingFor('Hair Care & Spa Keratin Treatment')}
                className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-[#B76E79] hover:border-[#B76E79] hover:text-[#0B0B0C] transition-all text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Book Hair Spa</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>

            {/* Card 2: HD Bridal & Party Makeup */}
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between text-left group border-[#B76E79]/30">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#B76E79]/20 border border-[#B76E79]/40 flex items-center justify-center text-[#F7E7CE] text-2xl mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                </div>
                <div className="text-xs uppercase tracking-widest text-[#B76E79] font-medium mb-1">
                  Bridal Haute Couture
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                  HD Bridal & Party Makeup
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                  Flawless, long-lasting makeup for your special days.
                </p>

                <ul className="space-y-2 text-xs text-gray-400 mb-6 border-t border-white/5 pt-4">
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    HD & 4K Airbrush Bridal Finish
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Engagement & Cocktail Glamour
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Pre-Bridal Luxury Radiance Rituals
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openBookingFor('HD Royal Bridal Makeover')}
                className="w-full py-2.5 px-4 rounded-xl btn-rose-gold transition-all text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Reserve Bridal Look</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>

            {/* Card 3: Skin & Aesthetics */}
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between text-left group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#B76E79]/15 border border-[#B76E79]/30 flex items-center justify-center text-[#F7E7CE] text-2xl mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-spa"></i>
                </div>
                <div className="text-xs uppercase tracking-widest text-[#B76E79] font-medium mb-1">
                  Dermal Rejuvenation
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                  Skin & Aesthetics
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                  Deep cleansing, advanced facials, and skin rejuvenation.
                </p>

                <ul className="space-y-2 text-xs text-gray-400 mb-6 border-t border-white/5 pt-4">
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Hydra-Glow Dermal Infusion
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    O3+ Diamond Glow & D-Tan
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Casmara Algae Firming Therapy
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openBookingFor('Skin & Aesthetics Hydra-Glow Facial')}
                className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-[#B76E79] hover:border-[#B76E79] hover:text-[#0B0B0C] transition-all text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Book Skin Facial</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>

            {/* Card 4: Body Art & Grooming */}
            <div className="glass-card rounded-2xl p-7 flex flex-col justify-between text-left group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#B76E79]/15 border border-[#B76E79]/30 flex items-center justify-center text-[#F7E7CE] text-2xl mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-sparkles"></i>
                </div>
                <div className="text-xs uppercase tracking-widest text-[#B76E79] font-medium mb-1">
                  Unisex Body Rituals
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-white mb-3">
                  Body Art & Grooming
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light">
                  Precision threading, waxing, and unisex grooming.
                </p>

                <ul className="space-y-2 text-xs text-gray-400 mb-6 border-t border-white/5 pt-4">
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Rica Italian Chocolate Waxing
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Crystal Luxury Manicure & Pedicure
                  </li>
                  <li className="flex items-center gap-2">
                    <i className="fa-solid fa-check text-[#B76E79]"></i>
                    Precision Beard Sculpting & Styling
                  </li>
                </ul>
              </div>

              <button
                onClick={() => openBookingFor('Body Grooming & Rica Waxing')}
                className="w-full py-2.5 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-[#B76E79] hover:border-[#B76E79] hover:text-[#0B0B0C] transition-all text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Book Grooming</span>
                <i className="fa-solid fa-arrow-right text-[10px]"></i>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 4. About & Ambience Banner (Parallax & Centered Floating Glass Card) */}
      <section id="experience" className="relative py-28 overflow-hidden">
        {/* Full-width parallax background image with dark luxury salon interior */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed transition-transform duration-700"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1920&auto=format&fit=crop')`,
          }}
        />

        {/* Dark Gradient Luxury Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C] via-[#0B0B0C]/85 to-[#0B0B0C]" />
        
        {/* Radial rose-gold highlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#B76E79]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Floating Glass Card in Center */}
          <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-14 border border-white/20 text-center shadow-2xl backdrop-blur-2xl">
            
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B76E79]/20 border border-[#B76E79]/40 text-[#F7E7CE] text-xs uppercase tracking-[0.25em] font-medium mb-6">
              <i className="fa-solid fa-award text-[#B76E79]"></i>
              The Bahoo Standard of Excellence
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Where Hygiene Meets <span className="italic text-[#B76E79]">Couture Luxury</span>
            </h2>

            <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto font-light leading-relaxed mb-10">
              Stepping into Bahoo Makeover Salon is entering a tranquil sanctuary of personalized beauty. Every mirror, basin, and chair is designed around comfort, supreme hygiene, and flawless aesthetics.
            </p>

            {/* 3 Pillars: Hygiene Standards, Premium Products, Expert Stylists */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-4 border-t border-white/10">
              
              {/* Pillar 1 */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[#B76E79]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-xl mb-4">
                  <i className="fa-solid fa-pump-medical"></i>
                </div>
                <h4 className="font-serif-luxury text-xl font-bold text-white mb-2">
                  Hygiene Standards
                </h4>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                  100% autoclave sterilization of metallic shears and tools. Single-use biodegradable towels, disposable gowns, and hospital-grade air purification.
                </p>
              </div>

              {/* Pillar 2 */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[#B76E79]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-xl mb-4">
                  <i className="fa-solid fa-crown"></i>
                </div>
                <h4 className="font-serif-luxury text-xl font-bold text-white mb-2">
                  Premium Products
                </h4>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                  Exclusively formulating with international houses: Kérastase Paris, L'Oréal Professionnel, MAC Cosmetics, Dyson Supersonic styling, and Casmara Spain.
                </p>
              </div>

              {/* Pillar 3 */}
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-[#B76E79]/40 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-xl mb-4">
                  <i className="fa-solid fa-palette"></i>
                </div>
                <h4 className="font-serif-luxury text-xl font-bold text-white mb-2">
                  Master Stylists
                </h4>
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                  Our senior bridal artists and cosmetology veterans hold extensive certifications across Delhi-NCR, bringing 10+ years of runway craftsmanship.
                </p>
              </div>

            </div>

            {/* Micro Call to Action in Banner */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={WHATSAPP_DIRECT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-rose-gold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold inline-flex items-center gap-2 shadow-xl"
              >
                <i className="fa-brands fa-whatsapp text-base"></i>
                <span>Speak with Head Stylist</span>
              </a>
              <button
                onClick={() => openBookingFor('VIP Consultation Session')}
                className="btn-ghost-glass px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-semibold inline-flex items-center gap-2"
              >
                <i className="fa-regular fa-calendar"></i>
                <span>Schedule Consultation</span>
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Location, Footer & WhatsApp Integration */}
      <footer id="contact" className="pt-20 pb-10 border-t border-white/10 relative bg-[#0B0B0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* 2-Column Footer Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            
            {/* Left Column (Map & Location Info) */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#F7E7CE] text-xs uppercase tracking-widest font-medium mb-3">
                  <i className="fa-solid fa-location-dot text-[#B76E79]"></i>
                  Prime Gurugram Address
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-white mb-2">
                  Visit Bahoo Makeover Salon
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light">
                  Conveniently situated in Kataria Market, right beside BPTP Park Serene & BPTP Spacio in Sector 37D, Gurugram.
                </p>
              </div>

              {/* Operating Info Card */}
              <div className="glass-panel p-5 rounded-2xl border border-white/10 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-sm shrink-0 mt-0.5">
                    <i className="fa-solid fa-map-pin"></i>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">Address</div>
                    <div className="text-gray-400 text-xs sm:text-sm mt-0.5">
                      Kataria Market, near BPTP Park Serene & Spacio, Sector 37D, Gurugram, Haryana 122006.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-sm shrink-0 mt-0.5">
                    <i className="fa-regular fa-clock"></i>
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold flex items-center gap-2">
                      Operating Hours
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-medium border border-emerald-500/30">
                        Open 7 Days
                      </span>
                    </div>
                    <div className="text-gray-400 text-xs sm:text-sm mt-0.5">
                      Monday to Sunday: 10:00 AM – 9:00 PM
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Google Maps Iframe */}
              <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden glass-card border border-white/15 relative">
                <iframe
                  title="Bahoo Makeover Salon Location Kataria Market Sector 37D Gurugram"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14032.222718104523!2d76.9691881!3d28.4477435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d176707bb0b17%3A0xb3adce1fefec9747!2sBPTP%20Park%20Serene%2C%20Sector%2037D%2C%20Gurugram%2C%20Haryana%20122006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(120%)' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                
                <a
                  href="https://maps.google.com/?q=Kataria+Market+BPTP+Park+Serene+Sector+37D+Gurugram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-[#0B0B0C]/90 text-[#F7E7CE] text-xs font-medium border border-white/20 hover:bg-[#B76E79] hover:text-[#0B0B0C] transition-colors flex items-center gap-1.5 backdrop-blur-md shadow-lg"
                >
                  <i className="fa-solid fa-diamond-turn-right"></i>
                  Get Directions
                </a>
              </div>
            </div>

            {/* Right Column (Direct Contact & Massive WhatsApp Button) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/15 relative text-left h-full flex flex-col justify-between">
                
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs uppercase tracking-widest font-medium mb-4">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    Instant VIP Desk
                  </div>

                  <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white mb-3">
                    Let's Create Your <span className="italic text-[#B76E79]">Look</span>
                  </h3>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-light mb-8">
                    Whether you are planning your dream wedding, refreshing your hair color, or indulging in an organic skin ritual, our concierge is ready to assist.
                  </p>

                  {/* Direct Contact Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <a
                      href="tel:+919958821452"
                      className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#B76E79]/40 transition-colors flex items-center gap-3"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-base shrink-0">
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      <div>
                        <div className="text-[11px] text-gray-400 uppercase tracking-wider">Direct Hotline</div>
                        <div className="text-white text-sm font-semibold">+91 99588 21452</div>
                      </div>
                    </a>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] text-base shrink-0">
                        <i className="fa-solid fa-envelope"></i>
                      </div>
                      <div>
                        <div className="text-[11px] text-gray-400 uppercase tracking-wider">Inquiries</div>
                        <div className="text-white text-sm font-semibold">bahoo.makeover@gmail.com</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Massive, Highly Visible "Chat on WhatsApp" Button */}
                <div className="space-y-4 pt-4 border-t border-white/10">
                  <a
                    href="https://wa.me/919958821452?text=Hi,%20I%20would%20like%20to%20book%20an%20appointment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-whatsapp-green py-4 sm:py-5 px-8 rounded-2xl flex items-center justify-center gap-3 text-lg sm:text-xl font-bold tracking-wide shadow-2xl hover:scale-[1.02] transition-all cursor-pointer group"
                  >
                    <i className="fa-brands fa-whatsapp text-2xl sm:text-3xl group-hover:scale-110 transition-transform"></i>
                    <span>Chat on WhatsApp</span>
                    <i className="fa-solid fa-arrow-right-long text-base opacity-75 group-hover:translate-x-1.5 transition-transform"></i>
                  </a>

                  <div className="flex items-center justify-between text-xs text-gray-400 px-2">
                    <span>⚡ Average response time: under 5 minutes</span>
                    <button
                      onClick={() => setIsBookingModalOpen(true)}
                      className="text-[#F7E7CE] hover:underline font-medium"
                    >
                      Use Booking Form &rarr;
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Bottom Bar: Copyright & Social Media Links */}
          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <span className="font-serif-luxury font-bold text-white tracking-widest">BAHOO</span>
              <span>•</span>
              <span>&copy; {new Date().getFullYear()} Bahoo Makeover Salon. All rights reserved. Sector 37D, Gurugram.</span>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center space-x-4">
              <a
                href={WHATSAPP_DIRECT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-emerald-400 transition-colors"
                aria-label="WhatsApp"
              >
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-pink-400 transition-colors"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href="https://maps.google.com/?q=Kataria+Market+BPTP+Park+Serene+Sector+37D+Gurugram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-[#F7E7CE] transition-colors"
                aria-label="Google Maps Reviews"
              >
                <i className="fa-solid fa-location-arrow"></i>
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Quick WhatsApp Button (Bottom Right) */}
      <a
        href={WHATSAPP_DIRECT_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full btn-whatsapp-green flex items-center justify-center text-white text-2xl shadow-2xl hover:scale-110 transition-transform group animate-glow-pulse"
        aria-label="Quick WhatsApp Contact"
      >
        <i className="fa-brands fa-whatsapp"></i>
        <span className="absolute right-16 px-3 py-1 rounded-xl bg-[#0B0B0C]/90 text-[#F7E7CE] text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/15 backdrop-blur-md pointer-events-none">
          Chat with Stylist
        </span>
      </a>

      {/* Interactive VIP Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        preSelectedService={selectedServiceForModal}
      />
    </div>
  );
}
