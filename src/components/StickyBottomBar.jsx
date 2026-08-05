import React from 'react';
import { Calendar, MessageSquare, PhoneCall, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StickyBottomBar({ onOpenTestDrive }) {
  const navigate = useNavigate();

  return (
    <>
      {/* Floating Cyber WhatsApp Quick Action */}
      <a
        href="https://wa.me/18008356248?text=Hello%20Velocity%20Motors%20Concierge%2C%20I%20would%20like%20to%20inquire%20about%20a%20vehicle."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 md:bottom-8 right-5 z-40 p-3.5 rounded-full bg-[#00C853] text-black shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center border-2 border-white/20 group"
        title="Chat with Velocity Concierge"
      >
        <MessageSquare className="w-6 h-6 fill-black" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-bold font-sans text-black pl-0 group-hover:pl-2">
          Concierge Live Chat
        </span>
      </a>

      {/* Mobile / Laptop Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#050B14]/90 backdrop-blur-xl border-t border-[#00B8FF]/20 py-3 px-4 md:hidden">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <a
            href="tel:+18008356248"
            className="p-3 rounded-xl bg-[#151F2E] border border-gray-800 text-white flex items-center justify-center"
            title="Call Showroom"
          >
            <PhoneCall className="w-5 h-5 text-[#00B8FF]" />
          </a>

          <button
            onClick={() => onOpenTestDrive ? onOpenTestDrive() : navigate('/book-test-drive')}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-lg shadow-[#00B8FF]/30"
          >
            <Calendar className="w-4 h-4" /> Book Home Test Drive
          </button>
        </div>
      </div>
    </>
  );
}
