import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, User, Mail, Phone, CheckCircle2, Zap, Car } from 'lucide-react';
import { CARS_DATA } from '../data/cars';

export default function TestDriveModal({ isOpen, onClose, preselectedCar = null }) {
  const [selectedCarId, setSelectedCarId] = useState(preselectedCar ? preselectedCar.id : CARS_DATA[0].id);
  const [testDriveType, setTestDriveType] = useState('home'); // 'home' or 'showroom'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '10:00 AM',
    address: '100 Cybernetic Way, Silicon Valley Flagship',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentCar = CARS_DATA.find(c => c.id === selectedCarId) || CARS_DATA[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050B14]/90 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl glass-panel rounded-3xl p-6 md:p-8 border border-[#00B8FF]/40 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-5 right-5 text-[#B8C2CC] hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#00B8FF]/20 border border-[#00B8FF]/40 flex items-center justify-center text-[#00B8FF]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold text-white font-heading">Book Cyber Test Drive</h2>
                <p className="text-xs text-[#00B8FF]">Doorstep Home Delivery or Flagship Showroom Experience</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Select Car */}
              <div>
                <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1.5">Select Vehicle</label>
                <div className="relative">
                  <select
                    value={selectedCarId}
                    onChange={(e) => setSelectedCarId(e.target.value)}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-sm focus:border-[#00B8FF] outline-none"
                  >
                    {CARS_DATA.map(car => (
                      <option key={car.id} value={car.id}>
                        {car.brand} {car.name} — {car.price} ({car.power})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Selected Car Preview Badge */}
              <div className="p-3 rounded-xl bg-[#0F1724] border border-[#00B8FF]/20 flex items-center gap-4">
                <img src={currentCar.image} alt={currentCar.name} className="w-20 h-12 object-cover rounded-lg" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-white">{currentCar.name}</p>
                  <p className="text-xs text-[#00B8FF]">{currentCar.power} • {currentCar.acceleration} • {currentCar.fuelType}</p>
                </div>
              </div>

              {/* Test Drive Type Selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTestDriveType('home')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    testDriveType === 'home' 
                      ? 'bg-[#00B8FF]/20 border-[#00B8FF] text-[#00B8FF]' 
                      : 'bg-[#0F1724] border-gray-800 text-gray-400'
                  }`}
                >
                  <MapPin className="w-4 h-4" /> Doorstep Home Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setTestDriveType('showroom')}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    testDriveType === 'showroom' 
                      ? 'bg-[#00B8FF]/20 border-[#00B8FF] text-[#00B8FF]' 
                      : 'bg-[#0F1724] border-gray-800 text-gray-400'
                  }`}
                >
                  <Car className="w-4 h-4" /> Showroom VIP Lounge
                </button>
              </div>

              {/* Date & Time Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Preferred Time</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00B8FF]"
                  >
                    <option>09:00 AM</option>
                    <option>11:00 AM</option>
                    <option>02:00 PM</option>
                    <option>04:00 PM</option>
                    <option>06:00 PM (Sunset Cyber Run)</option>
                  </select>
                </div>
              </div>

              {/* Customer Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="john@velocity.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-1234"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                </div>
              </div>

              {testDriveType === 'home' && (
                <div>
                  <label className="block text-xs font-mono text-[#B8C2CC] uppercase mb-1">Delivery Address</label>
                  <input
                    type="text"
                    required
                    placeholder="123 Cyber Way, Beverly Hills, CA"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold uppercase tracking-widest text-xs hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30 mt-4 flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4" /> Confirm VIP Test Drive Booking
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#00C853]/20 border border-[#00C853] text-[#00C853] flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-white font-heading">Test Drive Reserved!</h3>
            <p className="text-sm text-[#B8C2CC] max-w-md mx-auto">
              Your VIP session for <span className="text-[#00B8FF] font-bold">{currentCar.name}</span> is confirmed for <span className="text-white">{formData.date || 'Tomorrow'}</span> at <span className="text-white">{formData.time}</span>.
            </p>
            <div className="p-4 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/20 max-w-md mx-auto text-xs text-left space-y-1 font-mono">
              <p><span className="text-[#00B8FF]">Reference ID:</span> VEL-{Math.floor(100000 + Math.random() * 900000)}</p>
              <p><span className="text-[#00B8FF]">Customer:</span> {formData.name}</p>
              <p><span className="text-[#00B8FF]">Location:</span> {testDriveType === 'home' ? formData.address : 'Velocity Flagship Showroom'}</p>
              <p><span className="text-[#00B8FF]">Concierge Phone:</span> +1 (800) 835-6248</p>
            </div>
            <button
              onClick={handleReset}
              className="px-8 py-3 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-xs uppercase tracking-wider hover:bg-[#3CCBFF]"
            >
              Done & Return to Showroom
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
