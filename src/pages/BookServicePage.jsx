import React, { useState } from 'react';
import { Wrench, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { SERVICES_LIST } from '../data/cars';

export default function BookServicePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">SERVICE BOOKING</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Schedule Cybernetic Service Maintenance
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Complimentary doorstep valet pickup & drop-off included with every maintenance package.
        </p>
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30 max-w-3xl mx-auto">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xl font-bold text-white font-heading mb-4">Book Service Session</h3>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Service Required</label>
              <select className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none">
                {SERVICES_LIST.map(s => (
                  <option key={s.id}>{s.title}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Vehicle Make & Model</label>
                <input type="text" required placeholder="e.g. Porsche 911 GT3" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Registration / VIN</label>
                <input type="text" required placeholder="VIN # or Reg No." className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Preferred Date</label>
                <input type="date" required className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Pickup Address</label>
                <input type="text" required placeholder="100 Silicon Way" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30">
              Confirm Service Booking & Pickup
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto animate-bounce" />
            <h3 className="text-2xl font-bold text-white font-heading">Service Booked!</h3>
            <p className="text-xs text-gray-400">Our flatbed valet team will arrive at your address on the selected date.</p>
          </div>
        )}
      </div>

    </div>
  );
}
