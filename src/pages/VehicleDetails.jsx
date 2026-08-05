import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Zap, Calendar, ShieldCheck, Star, Sliders, ArrowLeft, Check, 
  Share2, Heart, DollarSign, Calculator, Cpu, Shield, ArrowRight
} from 'lucide-react';

import View360Placeholder from '../components/View360Placeholder';
import EmiCalculatorWidget from '../components/EmiCalculatorWidget';
import CarCard from '../components/CarCard';
import { CARS_DATA } from '../data/cars';

export default function VehicleDetails({ onOpenTestDrive }) {
  const { carId } = useParams();
  const navigate = useNavigate();

  const car = CARS_DATA.find(c => c.id === carId) || CARS_DATA[0];
  const [selectedColor, setSelectedColor] = useState(car.colorOptions ? car.colorOptions[0] : null);
  const [selectedVariant, setSelectedVariant] = useState(car.variants ? car.variants[0] : null);
  const [activeTab, setActiveTab] = useState('overview'); // overview, specs, features, variants

  const similarCars = CARS_DATA.filter(c => c.id !== car.id && (c.category === car.category || c.brand === car.brand)).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back Button */}
      <div className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)} 
          className="inline-flex items-center gap-2 text-xs text-[#00B8FF] hover:underline font-mono"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Vehicles
        </button>
        <div className="flex gap-2">
          <button className="p-2 rounded-xl bg-[#151F2E] text-gray-400 hover:text-white border border-gray-800">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl bg-[#151F2E] text-gray-400 hover:text-[#FF5252] border border-gray-800">
            <Heart className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hero Vehicle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Gallery & 360 */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="relative aspect-[16/10] rounded-3xl overflow-hidden glass-panel border border-[#00B8FF]/30">
            <img 
              src={car.image} 
              alt={car.name} 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              {car.isCertified && (
                <span className="px-3 py-1 rounded-full bg-[#050B14]/80 text-[#00B8FF] text-xs font-semibold uppercase tracking-wider border border-[#00B8FF]/40 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Certified 220-Pt Checked
                </span>
              )}
              {car.fuelType.includes('Electric') && (
                <span className="px-3 py-1 rounded-full bg-[#00B8FF]/20 text-[#3CCBFF] text-xs font-semibold uppercase tracking-wider border border-[#00B8FF]/60 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#00B8FF]" /> Pure EV
                </span>
              )}
            </div>
          </div>

          {/* Interactive 360 Component */}
          <View360Placeholder car={car} />

        </div>

        {/* Right Column - Specs & Booking Bar */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#00B8FF]/30 space-y-6">
            <div>
              <div className="flex justify-between items-center text-xs font-mono text-[#00B8FF] mb-1">
                <span>{car.brand} • {car.year}</span>
                <span className="flex items-center gap-1 text-white">
                  <Star className="w-3.5 h-3.5 fill-[#00B8FF] text-[#00B8FF]" /> {car.rating} ({car.reviewsCount} Reviews)
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-white font-heading">{car.name}</h1>
              <p className="text-xs text-[#B8C2CC] mt-2 leading-relaxed">{car.overview}</p>
            </div>

            {/* Pricing Section */}
            <div className="p-4 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/20 flex items-baseline justify-between">
              <div>
                <span className="text-[10px] text-gray-400 block font-mono">OFFICIAL PRICE</span>
                <span className="text-3xl font-extrabold text-white font-heading">{selectedVariant ? selectedVariant.price : car.price}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#00B8FF] block font-mono">ESTIMATED EMI</span>
                <span className="text-sm font-bold text-[#3CCBFF]">{car.emiMonthly}</span>
              </div>
            </div>

            {/* Quick Spec Badges Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-gray-500 block text-[10px]">HORSEPOWER</span>
                <span className="text-white font-bold text-sm font-heading">{selectedVariant ? selectedVariant.hp : car.power}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-gray-500 block text-[10px]">ACCELERATION</span>
                <span className="text-[#00B8FF] font-bold text-sm font-heading">{car.acceleration}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-gray-500 block text-[10px]">TOP SPEED</span>
                <span className="text-white font-bold text-sm font-heading">{car.topSpeed}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-gray-500 block text-[10px]">RANGE / FUEL</span>
                <span className="text-white font-bold text-sm font-heading truncate block">{car.batteryRange !== "N/A" ? car.batteryRange : car.fuelType}</span>
              </div>
            </div>

            {/* Color Option Selector */}
            {car.colorOptions && (
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-2">SELECT EXTERIOR FINISH: <strong className="text-white">{selectedColor?.name}</strong></label>
                <div className="flex gap-3">
                  {car.colorOptions.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c)}
                      style={{ backgroundColor: c.hex }}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor?.name === c.name ? 'border-[#00B8FF] scale-110 shadow-lg shadow-[#00B8FF]/40' : 'border-transparent opacity-80 hover:opacity-100'
                      }`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Variant Selector */}
            {car.variants && (
              <div>
                <label className="text-xs font-mono text-gray-400 block mb-2">AVAILABLE VARIANTS</label>
                <div className="space-y-2">
                  {car.variants.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedVariant(v)}
                      className={`w-full p-3 rounded-xl border text-xs text-left flex justify-between items-center transition-all ${
                        selectedVariant?.name === v.name ? 'bg-[#00B8FF]/10 border-[#00B8FF] text-white' : 'bg-[#050B14] border-gray-800 text-gray-400'
                      }`}
                    >
                      <span className="font-bold font-heading">{v.name}</span>
                      <span className="text-[#00B8FF] font-mono">{v.price} ({v.hp})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onOpenTestDrive ? onOpenTestDrive(car) : navigate('/book-test-drive')}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest text-center hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30 flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Schedule Home Test Drive
              </button>

              <Link
                to={`/compare?car1=${car.id}`}
                className="w-full py-3 rounded-xl bg-[#0F1724] border border-[#00B8FF]/30 text-white font-semibold text-xs text-center hover:bg-[#00B8FF]/10 transition-all flex items-center justify-center gap-2"
              >
                <Sliders className="w-4 h-4 text-[#00B8FF]" /> Compare with Competitors
              </Link>
            </div>

          </div>

        </div>

      </div>

      {/* Detailed Specifications & Features Tabs */}
      <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-[#00B8FF]/20 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-800 gap-6 text-sm font-heading font-bold">
          {['overview', 'specs', 'features'].map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`pb-3 uppercase tracking-wider transition-all border-b-2 ${
                activeTab === t ? 'border-[#00B8FF] text-[#00B8FF]' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white font-heading">Engineering & Performance Summary</h3>
            <p className="text-sm text-[#B8C2CC] leading-relaxed max-w-4xl">{car.overview}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-xs text-gray-500 font-mono block">ENGINE / POWERTRAIN</span>
                <span className="text-sm font-bold text-white">{car.engine}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-xs text-gray-500 font-mono block">DRIVETRAIN</span>
                <span className="text-sm font-bold text-[#00B8FF]">{car.drivetrain}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-xs text-gray-500 font-mono block">TRANSMISSION</span>
                <span className="text-sm font-bold text-white">{car.transmission}</span>
              </div>
              <div className="p-4 rounded-xl bg-[#050B14] border border-white/5">
                <span className="text-xs text-gray-500 font-mono block">CHARGING TIME</span>
                <span className="text-sm font-bold text-white">{car.chargingTime}</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'specs' && car.specs && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            {Object.entries(car.specs).map(([key, value]) => (
              <div key={key} className="p-4 rounded-xl bg-[#050B14] border border-white/5 flex justify-between items-center">
                <span className="uppercase text-gray-400">{key.replace(/([A-Z])/g, ' $1')}</span>
                <span className="text-white font-bold">{value}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'features' && car.features && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {car.features.map((feat, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#050B14] border border-[#00B8FF]/20 flex items-start gap-3">
                <Check className="w-5 h-5 text-[#00B8FF] flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white font-medium">{feat}</span>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Embedded EMI Calculator */}
      <EmiCalculatorWidget initialPrice={car.priceNumeric} />

      {/* Similar Recommended Cars */}
      {similarCars.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-white font-heading mb-6">Similar High-Performance Vehicles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarCars.map(c => (
              <CarCard key={c.id} car={c} onOpenTestDrive={onOpenTestDrive} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
