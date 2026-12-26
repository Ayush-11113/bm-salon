import React, { useState } from 'react';
import confetti from 'canvas-confetti';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: string;
}

const SERVICES_LIST = [
  {
    category: 'Hair Care & Spa',
    items: [
      'Volume Explosion Keratin Treatment',
      'Olaplex Bond Rebuilding Hair Spa',
      'Balayage & Global Highlights',
      'Botox Hair Deep Infusion',
      'Signature Haircut & Blowdry',
    ],
  },
  {
    category: 'HD Bridal & Party Makeup',
    items: [
      'HD Royal Bridal Makeover',
      'Airbrush Wedding Ceremony Look',
      'Cocktail & Sangeet Party Glam',
      'Reception & Engagement Makeover',
      'Pre-Bridal Glow Ritual (3 Sittings)',
    ],
  },
  {
    category: 'Skin & Aesthetics',
    items: [
      'Hydra-Glow Deep Cleansing Facial',
      'O3+ Bridal D-Tan & Radiance',
      'Casmara Luxury Algae Mask Facial',
      'Anti-Pigmentation Rejuvenation',
      'Acne Purifying & Clarifying Therapy',
    ],
  },
  {
    category: 'Body Art & Grooming',
    items: [
      'Rica White Chocolate Brazilian Waxing',
      'Luxury Crystal Pedicure & Manicure',
      'Artisan Acrylic & Gel Nail Extensions',
      'Gentlemen Beard Sculpting & Hair Spa',
      'Full Body Polish & Aromatherapy',
    ],
  },
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preSelectedService,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(
    preSelectedService || 'HD Royal Bridal Makeover'
  );
  const [date, setDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('11:30 AM');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#B76E79', '#F7E7CE', '#D48A94', '#FFFFFF'],
      });
    } catch {
      // ignore
    }

    const message = `Hi Bahoo Makeover Salon, I would like to book a VIP appointment.%0A%0A✨ *Client:* ${encodeURIComponent(
      name || 'Valued Guest'
    )}%0A📞 *Contact:* ${encodeURIComponent(phone || 'Via WhatsApp')}%0A💆‍♀️ *Service:* ${encodeURIComponent(
      selectedService
    )}%0A📅 *Preferred Date:* ${encodeURIComponent(date)}%0A⏰ *Preferred Time:* ${encodeURIComponent(
      timeSlot
    )}${notes ? `%0A📝 *Special Requests:* ${encodeURIComponent(notes)}` : ''}%0A%0APlease confirm availability. Thank you!`;

    const waUrl = `https://wa.me/919958821452?text=${message}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-lg glass-panel rounded-2xl p-6 sm:p-8 border border-white/15 shadow-2xl text-left max-h-[90vh] overflow-y-auto no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition-colors w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10"
          aria-label="Close modal"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B76E79]/15 border border-[#B76E79]/30 text-[#F7E7CE] text-xs uppercase tracking-widest mb-2 font-medium">
            <i className="fa-solid fa-crown text-[#B76E79]"></i>
            Bahoo VIP Reservation
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold">
            Book Your <span className="italic text-[#B76E79]">Experience</span>
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            Sector 37D, Gurugram • Direct WhatsApp Instant Confirmation
          </p>
        </div>

        {/* Booking Form */}
        <form onSubmit={handleWhatsAppBooking} className="space-y-4 text-sm">
          {/* Service Selection */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
              Select Signature Service
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-[#B76E79] transition-colors"
              required
            >
              {SERVICES_LIST.map((group) => (
                <optgroup key={group.category} label={group.category} className="bg-[#1C1C1E] text-[#F7E7CE]">
                  {group.items.map((item) => (
                    <option key={item} value={item} className="text-white bg-[#141416]">
                      {item}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Your Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Priya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#B76E79] transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#B76E79] transition-colors"
              />
            </div>
          </div>

          {/* Date & Time Slot */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-[#B76E79] transition-colors [color-scheme:dark]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
                Preferred Time
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-[#B76E79] transition-colors"
              >
                <option value="10:30 AM">10:30 AM (Morning Glow)</option>
                <option value="11:30 AM">11:30 AM (Recommended)</option>
                <option value="01:30 PM">01:30 PM (Mid-day)</option>
                <option value="03:30 PM">03:30 PM (Afternoon)</option>
                <option value="05:30 PM">05:30 PM (Evening Twilight)</option>
                <option value="07:00 PM">07:00 PM (Night Pamper)</option>
              </select>
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-300 mb-1.5 font-medium">
              Special Requests or Stylist Notes (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Sensitive scalp, bridal trial consultation, or specific product inquiries..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#141416] border border-white/15 rounded-xl px-3.5 py-2 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#B76E79] transition-colors resize-none"
            ></textarea>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full btn-whatsapp-green py-3 px-6 rounded-xl flex items-center justify-center gap-2 text-base font-semibold shadow-lg hover:shadow-green-500/25 transition-all"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
              Confirm & Book via WhatsApp
            </button>
            <p className="text-center text-[11px] text-gray-400 mt-2">
              Opens WhatsApp with your pre-filled reservation details. No advance payment required.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
