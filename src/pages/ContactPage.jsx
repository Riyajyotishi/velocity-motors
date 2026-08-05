import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, CheckCircle2, Zap } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CONCIERGE DESK</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Contact Velocity Concierge
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Our global supercar specialists are available 24/7 for private vehicle inquiries, custom orders, and VIP lounge visits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-white font-heading mb-4">Send a Direct Inquiry</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Full Name</label>
                    <input type="text" required placeholder="Alexander Vance" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Email Address</label>
                    <input type="email" required placeholder="alexander@domain.com" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Phone Number</label>
                    <input type="tel" required placeholder="+1 (800) 000-0000" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Topic</label>
                    <select className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none">
                      <option>General Supercar Inquiry</option>
                      <option>Schedule Showroom Private Tour</option>
                      <option>Instant Finance & Trade-In</option>
                      <option>Custom Factory Order</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Your Message</label>
                  <textarea rows="4" required placeholder="Describe your vehicle interest or preferred date..." className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"></textarea>
                </div>

                <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30">
                  Transmit Inquiry to Concierge
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white font-heading">Inquiry Sent!</h3>
                <p className="text-xs text-gray-400">Our concierge officer will connect with you shortly.</p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info & Map Placeholder */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-[#00B8FF]/20 space-y-4">
            <h3 className="text-lg font-bold text-white font-heading">Global Flagship Details</h3>

            <div className="space-y-3 text-xs font-mono text-gray-300">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#050B14] border border-white/5">
                <MapPin className="w-5 h-5 text-[#00B8FF]" />
                <div>
                  <span className="text-white font-bold block">Flagship Address</span>
                  <span>100 Cybernetic Way, Silicon Valley, CA 94025</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#050B14] border border-white/5">
                <Phone className="w-5 h-5 text-[#00B8FF]" />
                <div>
                  <span className="text-white font-bold block">Toll-Free Phone</span>
                  <span>+1 (800) 835-6248</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#050B14] border border-white/5">
                <Mail className="w-5 h-5 text-[#00B8FF]" />
                <div>
                  <span className="text-white font-bold block">Email Concierge</span>
                  <span>concierge@velocitymotors.com</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#050B14] border border-white/5">
                <Clock className="w-5 h-5 text-[#00B8FF]" />
                <div>
                  <span className="text-white font-bold block">Working Hours</span>
                  <span>Mon-Sun: 08:00 AM - 10:00 PM EST</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Placeholder */}
          <div className="glass-panel aspect-[16/9] rounded-3xl overflow-hidden border border-[#00B8FF]/20 relative flex items-center justify-center bg-[#050B14]">
            <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" alt="Map Location" className="w-full h-full object-cover brightness-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-transparent to-transparent"></div>
            <div className="absolute text-center">
              <MapPin className="w-8 h-8 text-[#00B8FF] mx-auto animate-bounce" />
              <span className="text-xs font-bold text-white font-mono block mt-1">VELOCITY SILICON VALLEY FLAGSHIP</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
