import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Wrench, Battery, Sparkles, Layers, Disc, Sun, ArrowRight, Calendar } from 'lucide-react';
import { SERVICES_LIST } from '../data/cars';

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Banner */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CYBERNETIC AUTOMOTIVE CARE</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Precision Telemetry & Detailing Services
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          From EV battery health diagnostics to 9H Titanium Ceramic Coating and stealth PPF wraps.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES_LIST.map(srv => (
          <div key={srv.id} id={srv.id} className="glass-card p-6 rounded-3xl border border-[#D9E3F0]/10 hover:border-[#00B8FF]/50 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#00B8FF]/20 text-[#00B8FF] flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white font-heading">{srv.title}</h3>
              <p className="text-xs text-[#B8C2CC] mt-2 leading-relaxed">{srv.desc}</p>
            </div>
            
            <Link
              to="/book-service"
              className="mt-6 py-3 px-4 rounded-xl bg-[#0F1724] border border-[#00B8FF]/30 text-white font-bold text-xs uppercase tracking-wider text-center hover:bg-[#00B8FF] hover:text-[#050B14] transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Service Appointment
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
