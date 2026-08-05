import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap, ShieldCheck, Star, SlidersHorizontal, Calendar, Gauge, ArrowRight } from 'lucide-react';

export default function CarCard({ car, onOpenTestDrive }) {
  const navigate = useNavigate();

  return (
    <div className="glass-card rounded-2xl overflow-hidden group flex flex-col justify-between h-full border border-[#D9E3F0]/10 hover:border-[#00B8FF]/50 transition-all duration-300">
      
      {/* Image Container with Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#050B14]">
        <img 
          src={car.image} 
          alt={car.name} 
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151F2E] via-transparent to-black/40"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {car.isCertified && (
            <span className="px-2.5 py-1 rounded-full bg-[#050B14]/80 backdrop-blur-md border border-[#00B8FF]/40 text-[#00B8FF] text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Certified
            </span>
          )}
          {car.fuelType.includes('Electric') && (
            <span className="px-2.5 py-1 rounded-full bg-[#00B8FF]/20 border border-[#00B8FF]/60 text-[#3CCBFF] text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#00B8FF]" /> 100% EV
            </span>
          )}
          {car.isBestDeal && (
            <span className="px-2.5 py-1 rounded-full bg-[#00C853]/20 border border-[#00C853]/50 text-[#00C853] text-[10px] font-semibold uppercase tracking-wider">
              Hot Deal
            </span>
          )}
        </div>

        {/* Rating tag */}
        <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-[11px] font-medium flex items-center gap-1">
          <Star className="w-3 h-3 text-[#00B8FF] fill-[#00B8FF]" />
          <span>{car.rating}</span>
        </div>

        {/* Year and Brand overlay */}
        <div className="absolute bottom-3 left-3 text-xs text-[#D9E3F0]/80 font-mono">
          {car.brand} • {car.year}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors line-clamp-1">
              {car.name}
            </h3>
          </div>
          
          <p className="text-xs text-[#B8C2CC] mb-4 line-clamp-2">
            {car.overview}
          </p>

          {/* Telemetry Specs Grid */}
          <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-[#0F1724]/90 border border-[#00B8FF]/10 mb-4 text-center">
            <div>
              <span className="block text-[9px] uppercase text-[#B8C2CC] tracking-wider font-mono">Power</span>
              <span className="text-xs font-bold text-white font-heading">{car.power}</span>
            </div>
            <div className="border-x border-[#00B8FF]/10">
              <span className="block text-[9px] uppercase text-[#B8C2CC] tracking-wider font-mono">0-60 mph</span>
              <span className="text-xs font-bold text-[#00B8FF] font-heading">{car.acceleration}</span>
            </div>
            <div>
              <span className="block text-[9px] uppercase text-[#B8C2CC] tracking-wider font-mono">Range / Fuel</span>
              <span className="text-xs font-bold text-white font-heading truncate block">{car.batteryRange !== "N/A" ? car.batteryRange : car.fuelType}</span>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div>
          <div className="flex items-baseline justify-between mb-4 border-t border-[#D9E3F0]/10 pt-3">
            <div>
              <span className="text-[10px] text-[#B8C2CC] block uppercase tracking-wider font-mono">Total Price</span>
              <span className="text-xl font-bold text-white font-heading">{car.price}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#00B8FF] block font-mono">EST. EMI</span>
              <span className="text-xs font-semibold text-[#3CCBFF]">{car.emiMonthly}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/cars/${car.id}`}
              className="py-2.5 px-3 rounded-xl bg-[#0F1724] border border-[#00B8FF]/30 text-white font-medium text-xs text-center hover:bg-[#00B8FF] hover:text-[#050B14] transition-all flex items-center justify-center gap-1"
            >
              Details <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => onOpenTestDrive ? onOpenTestDrive(car) : navigate('/book-test-drive')}
              className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-wider text-center hover:opacity-90 transition-all flex items-center justify-center gap-1 shadow-md shadow-[#00B8FF]/20"
            >
              <Calendar className="w-3.5 h-3.5" /> Test Drive
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
