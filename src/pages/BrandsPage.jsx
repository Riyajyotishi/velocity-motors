import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Globe } from 'lucide-react';
import { BRANDS_LIST } from '../data/cars';

export default function BrandsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Banner */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">AUTOMOTIVE MARQUES</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Global Luxury & Supercar Brands
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Explore iconic performance automakers from Germany, USA, Sweden, UK, China, and India.
        </p>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BRANDS_LIST.map(brand => (
          <Link
            key={brand.id}
            to={`/brands/${brand.id}`}
            className="glass-card p-6 rounded-3xl border border-[#D9E3F0]/10 hover:border-[#00B8FF]/50 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold text-2xl group-hover:bg-[#00B8FF] group-hover:text-[#050B14] transition-colors">
                  {brand.name.charAt(0)}
                </div>
                <span className="px-3 py-1 rounded-full bg-[#00B8FF]/10 text-[#00B8FF] text-[10px] font-mono border border-[#00B8FF]/30 flex items-center gap-1">
                  <Globe className="w-3 h-3" /> {brand.origin}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors">{brand.name}</h3>
              <p className="text-xs text-[#00B8FF] italic font-mono mt-1">"{brand.tag}"</p>
              <p className="text-xs text-gray-400 mt-3">{brand.totalModels} Models Available in Showroom</p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-[#00B8FF] font-bold">
              <span>View Brand Inventory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
