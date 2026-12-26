import React from 'react';

interface HeroFormalCardProps {
  onBookAppointment: () => void;
  whatsappLink: string;
}

export const HeroFormalCard: React.FC<HeroFormalCardProps> = ({
  onBookAppointment,
  whatsappLink,
}) => {
  return (
    <div className="w-full max-w-[480px] rounded-2xl bg-[#121215] border border-white/10 shadow-2xl overflow-hidden">
      {/* Top Salon Imagery */}
      <div className="relative h-60 w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop"
          alt="Bahoo Makeover Salon Interior in Sector 37D Gurugram"
          className="w-full h-full object-cover object-center brightness-90 hover:scale-105 transition-transform duration-700"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-black/30 to-transparent" />

        {/* Status Pill Badge */}
        <div className="absolute top-4 left-4 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-xs text-white">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-medium">Open Today: 10 AM – 9 PM</span>
          </div>
        </div>

        {/* Location Caption */}
        <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between text-xs text-gray-200">
          <span className="font-semibold text-white tracking-wide flex items-center gap-1.5">
            <i className="fa-solid fa-location-dot text-[#B76E79]"></i>
            Sector 37D, Kataria Market
          </span>
          <span className="text-gray-300">Gurugram</span>
        </div>
      </div>

      {/* Formal Information Body */}
      <div className="p-6 space-y-5">
        <div>
          <div className="text-[11px] uppercase tracking-widest text-[#B76E79] font-medium mb-1">
            HAUTE BEAUTY SANCTUARY
          </div>
          <h3 className="font-serif-luxury text-2xl font-bold text-white leading-snug">
            Bahoo Makeover Salon
          </h3>
          <p className="text-gray-300 text-xs sm:text-sm mt-1.5 leading-relaxed font-light">
            Providing tailored unisex hair care, HD bridal transformations, and dermatological facials with medical-grade hygiene standards.
          </p>
        </div>

        {/* Feature List (Formal, Crisp) */}
        <div className="space-y-2.5 pt-2 border-t border-white/10 text-xs">
          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-6 h-6 rounded-lg bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] shrink-0">
              <i className="fa-solid fa-shield-virus text-xs"></i>
            </div>
            <span>100% Autoclave sterilized tools & single-use disposables</span>
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-6 h-6 rounded-lg bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] shrink-0">
              <i className="fa-solid fa-certificate text-xs"></i>
            </div>
            <span>Certified senior artists (L'Oréal & Kérastase certified)</span>
          </div>

          <div className="flex items-center gap-3 text-gray-300">
            <div className="w-6 h-6 rounded-lg bg-[#B76E79]/20 flex items-center justify-center text-[#F7E7CE] shrink-0">
              <i className="fa-solid fa-gem text-xs"></i>
            </div>
            <span>Dedicated HD bridal & aesthetic treatment suites</span>
          </div>
        </div>

        {/* Dual Actions */}
        <div className="pt-2 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onBookAppointment}
            className="w-full py-3 px-4 rounded-xl btn-rose-gold text-xs font-semibold uppercase tracking-wider text-center cursor-pointer transition-transform active:scale-95"
          >
            Book Slot
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-xl btn-whatsapp-green text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
          >
            <i className="fa-brands fa-whatsapp text-sm"></i>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
