import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { BRANDS_LIST, BODY_TYPES } from '../data/cars';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050B14] border-t border-[#00B8FF]/20 pt-16 pb-24 md:pb-12 text-[#B8C2CC] relative overflow-hidden">
      
      {/* Background Cyber Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#00B8FF]/5 blur-3xl pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Newsletter Card */}
        <div className="glass-panel rounded-3xl p-8 border border-[#00B8FF]/30 mb-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">
                VELOCITY CYBER INSIDER
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white font-heading">
                Receive Private Hypercar Drops & Exclusive Test Drive Invitations
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                Join 45,000+ luxury automobile collectors. No spam, only high-performance updates.
              </p>
            </div>

            <div className="lg:col-span-5">
              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="relative flex">
                  <input
                    type="email"
                    required
                    placeholder="Enter your VIP email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-2xl py-3.5 pl-4 pr-32 text-white text-sm outline-none focus:border-[#00B8FF]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-5 bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1 hover:opacity-90 transition-opacity"
                  >
                    Subscribe <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="p-3 rounded-2xl bg-[#00C853]/20 border border-[#00C853] text-[#00C853] text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> You are subscribed to Velocity VIP Drops!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-16 text-xs">
          
          {/* Brand Info Column */}
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-[#00B8FF]" />
              <span className="text-xl font-bold text-white font-heading">VELOCITY<span className="text-[#00B8FF]">MOTORS</span></span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              The premier hypercar & luxury electric vehicle showroom. Delivering futuristic automotive technology, certified pre-owned supercars, instant financing, and doorstep test drive experiences globally.
            </p>
            <div className="space-y-1.5 text-gray-300 font-mono">
              <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#00B8FF]" /> 100 Cybernetic Way, Silicon Valley, CA</p>
              <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#00B8FF]" /> +1 (800) 835-6248</p>
              <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#00B8FF]" /> concierge@velocitymotors.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-heading border-b border-[#00B8FF]/20 pb-2">Navigation</h4>
            <ul className="space-y-2.5">
              <li><Link to="/buy-cars" className="hover:text-[#00B8FF] transition-colors">Buy Supercars</Link></li>
              <li><Link to="/sell-car" className="hover:text-[#00B8FF] transition-colors">Sell Your Car</Link></li>
              <li><Link to="/compare" className="hover:text-[#00B8FF] transition-colors">Compare Vehicles</Link></li>
              <li><Link to="/brands" className="hover:text-[#00B8FF] transition-colors">Featured Brands</Link></li>
              <li><Link to="/gallery" className="hover:text-[#00B8FF] transition-colors">360° Studio Gallery</Link></li>
              <li><Link to="/about" className="hover:text-[#00B8FF] transition-colors">About Velocity</Link></li>
            </ul>
          </div>

          {/* Body Types */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-heading border-b border-[#00B8FF]/20 pb-2">Body Categories</h4>
            <ul className="space-y-2.5">
              <li><Link to="/category/suv" className="hover:text-[#00B8FF] transition-colors">SUVs & Crossovers</Link></li>
              <li><Link to="/category/sedan" className="hover:text-[#00B8FF] transition-colors">Executive Sedans</Link></li>
              <li><Link to="/category/luxury" className="hover:text-[#00B8FF] transition-colors">Luxury Supercars</Link></li>
              <li><Link to="/category/sports" className="hover:text-[#00B8FF] transition-colors">Track Sports Cars</Link></li>
              <li><Link to="/category/electric" className="hover:text-[#00B8FF] transition-colors">100% Electric (EV)</Link></li>
              <li><Link to="/category/commercial" className="hover:text-[#00B8FF] transition-colors">Commercial Haulers</Link></li>
            </ul>
          </div>

          {/* Cyber Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-heading border-b border-[#00B8FF]/20 pb-2">Services & Care</h4>
            <ul className="space-y-2.5">
              <li><Link to="/finance" className="hover:text-[#00B8FF] transition-colors">Instant Car Finance</Link></li>
              <li><Link to="/insurance" className="hover:text-[#00B8FF] transition-colors">Zero-Dep Insurance</Link></li>
              <li><Link to="/emi-calculator" className="hover:text-[#00B8FF] transition-colors">EMI Calculator</Link></li>
              <li><Link to="/services" className="hover:text-[#00B8FF] transition-colors">Cyber Diagnostics</Link></li>
              <li><Link to="/book-service" className="hover:text-[#00B8FF] transition-colors">Book Maintenance</Link></li>
              <li><Link to="/offers" className="hover:text-[#00C853] transition-colors">VIP Offers & Deals</Link></li>
            </ul>
          </div>

          {/* Support & Legal */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-heading border-b border-[#00B8FF]/20 pb-2">Support & Info</h4>
            <ul className="space-y-2.5">
              <li><Link to="/reviews" className="hover:text-[#00B8FF] transition-colors">Customer Reviews</Link></li>
              <li><Link to="/blogs" className="hover:text-[#00B8FF] transition-colors">Automotive Blogs</Link></li>
              <li><Link to="/faqs" className="hover:text-[#00B8FF] transition-colors">Help & FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-[#00B8FF] transition-colors">Contact Concierge</Link></li>
              <li><Link to="/privacy" className="hover:text-[#00B8FF] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#00B8FF] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="border-t border-[#D9E3F0]/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} VELOCITY MOTORS. All rights reserved. Ultra-Modern Automotive Showroom.</p>
          <div className="flex items-center gap-4 text-[#B8C2CC]">
            <Link to="/privacy" className="hover:text-[#00B8FF]">Privacy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-[#00B8FF]">Terms</Link>
            <span>•</span>
            <Link to="/faqs" className="hover:text-[#00B8FF]">Telemetry Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
