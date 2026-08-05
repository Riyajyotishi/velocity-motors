import React, { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, Zap } from 'lucide-react';
import { CARS_DATA } from '../data/cars';

export default function BookTestDrivePage() {
  const [selectedCar, setSelectedCar] = useState(CARS_DATA[0].id);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">VIP EXPERIENCE</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Book Doorstep Test Drive
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Choose your desired vehicle, preferred time slot, and delivery address. Our car specialist will arrive on schedule.
        </p>
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Select Vehicle</label>
              <select
                value={selectedCar}
                onChange={(e) => setSelectedCar(e.target.value)}
                className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
              >
                {CARS_DATA.map(c => (
                  <option key={c.id} value={c.id}>{c.brand} {c.name} — {c.power}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Preferred Date</label>
                <input type="date" required className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Preferred Time Slot</label>
                <select className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none">
                  <option>10:00 AM</option>
                  <option>01:00 PM</option>
                  <option>04:00 PM</option>
                  <option>06:30 PM (Sunset Run)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Full Name</label>
                <input type="text" required placeholder="John Smith" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Phone Number</label>
                <input type="tel" required placeholder="+1 (555) 000-0000" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1">Doorstep Address</label>
              <input type="text" required placeholder="Address for vehicle drop-off" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
            </div>

            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30">
              Confirm Test Drive Booking
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto animate-bounce" />
            <h3 className="text-2xl font-bold text-white font-heading">Test Drive Reserved!</h3>
            <p className="text-xs text-gray-400">Our logistics team will confirm your vehicle drop-off time shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
