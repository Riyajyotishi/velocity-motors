import React from 'react';
import { Zap, ShieldCheck, Award, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-16 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto space-y-4">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block">OUR HERITAGE</span>
        <h1 className="text-3xl sm:text-6xl font-bold text-white font-heading">
          Redefining Automotive Luxury
        </h1>
        <p className="text-sm text-[#B8C2CC] leading-relaxed max-w-2xl mx-auto font-sans">
          VELOCITY MOTORS was founded with a singular objective: to combine hypercar craftsmanship, zero-emission electric innovation, and 100% transparent digital transactions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-3xl border border-[#00B8FF]/20 text-center space-y-3">
          <ShieldCheck className="w-10 h-10 text-[#00B8FF] mx-auto" />
          <h3 className="text-xl font-bold text-white font-heading">100% Verified Telemetry</h3>
          <p className="text-xs text-[#B8C2CC] leading-relaxed">
            Every supercar in our collection undergoes 220-point digital laser alignment, battery degradation testing, and frame integrity checks.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-[#00B8FF]/20 text-center space-y-3">
          <Globe className="w-10 h-10 text-[#00B8FF] mx-auto" />
          <h3 className="text-xl font-bold text-white font-heading">Global VIP Logistics</h3>
          <p className="text-xs text-[#B8C2CC] leading-relaxed">
            Enclosed flatbed transport delivering supercars directly to your driveway anywhere globally.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-[#00B8FF]/20 text-center space-y-3">
          <Award className="w-10 h-10 text-[#00B8FF] mx-auto" />
          <h3 className="text-xl font-bold text-white font-heading">Award-Winning Showroom</h3>
          <p className="text-xs text-[#B8C2CC] leading-relaxed">
            Voted #1 Next-Gen Luxury Showroom by International Automotive Forum 2025.
          </p>
        </div>
      </div>

    </div>
  );
}
