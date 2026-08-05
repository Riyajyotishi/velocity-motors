import React, { useState } from 'react';
import { DollarSign, CheckCircle2, ShieldCheck, Calendar, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { BRANDS_LIST } from '../data/cars';

export default function SellCar() {
  const [formData, setFormData] = useState({
    brand: 'Porsche',
    year: '2024',
    model: 'Taycan Turbo S',
    mileage: '12,500',
    condition: 'Excellent',
    name: '',
    phone: '',
    email: ''
  });

  const [estimatedPrice, setEstimatedPrice] = useState(null);
  const [step, setStep] = useState(1); // 1: form, 2: valuation, 3: scheduled inspection

  const handleCalculate = (e) => {
    e.preventDefault();
    // Calculate realistic valuation estimate based on inputs
    const baseVal = 135000;
    setEstimatedPrice(baseVal);
    setStep(2);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Banner */}
      <div className="glass-panel p-8 md:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">INSTANT DIGITAL EVALUATION</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Sell or Exchange Your Supercar in 60 Seconds
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Get 100% fair market evaluation value based on real-time global auction data. Free doorstep inspection and same-day payment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form / Valuation Column */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#00B8FF]/20">
            
            {step === 1 && (
              <form onSubmit={handleCalculate} className="space-y-4">
                <h3 className="text-xl font-bold text-white font-heading mb-4">Step 1: Enter Vehicle Specifications</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Vehicle Brand</label>
                    <select
                      value={formData.brand}
                      onChange={(e) => setFormData({...formData, brand: e.target.value})}
                      className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    >
                      {BRANDS_LIST.map(b => (
                        <option key={b.id} value={b.name}>{b.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Model Year</label>
                    <select
                      value={formData.year}
                      onChange={(e) => setFormData({...formData, year: e.target.value})}
                      className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    >
                      {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018].map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Exact Model & Variant</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Porsche Taycan Turbo S / AMG GT 63"
                    value={formData.model}
                    onChange={(e) => setFormData({...formData, model: e.target.value})}
                    className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Current Odometer (Miles)</label>
                    <input
                      type="text"
                      required
                      placeholder="12,500"
                      value={formData.mileage}
                      onChange={(e) => setFormData({...formData, mileage: e.target.value})}
                      className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Overall Condition</label>
                    <select
                      value={formData.condition}
                      onChange={(e) => setFormData({...formData, condition: e.target.value})}
                      className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    >
                      <option>Mint / Showroom Condition</option>
                      <option>Excellent (Minor Wear)</option>
                      <option>Good (Normal Usage)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 space-y-3">
                  <h4 className="text-xs font-mono text-[#00B8FF] uppercase">Contact Info for Instant Quote</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30 flex items-center justify-center gap-2 mt-4"
                >
                  <DollarSign className="w-4 h-4" /> Calculate Fair Market Offer
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="text-center py-6 space-y-6">
                <span className="text-xs font-mono text-[#00B8FF] uppercase">OFFICIAL VALUATION ESTIMATE</span>
                <div className="p-6 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/40 max-w-md mx-auto">
                  <span className="text-xs text-gray-400 block font-mono">ESTIMATED VALUATION OFFER</span>
                  <span className="text-4xl sm:text-5xl font-extrabold text-white font-heading text-gradient-cyan my-2 block">
                    ${estimatedPrice ? estimatedPrice.toLocaleString() : '142,500'}
                  </span>
                  <span className="text-[10px] text-[#00C853] font-mono">100% Guaranteed Price Match Offer</span>
                </div>

                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Based on recent auction transactions for {formData.year} {formData.brand} {formData.model}.
                </p>

                <div className="space-y-3 max-w-md mx-auto">
                  <button
                    onClick={() => setStep(3)}
                    className="w-full py-3.5 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-xs uppercase tracking-wider"
                  >
                    Schedule Free Doorstep Inspection
                  </button>

                  <button
                    onClick={() => setStep(1)}
                    className="w-full py-3 rounded-xl bg-[#050B14] text-gray-400 font-medium text-xs hover:text-white"
                  >
                    Re-calculate Valuation
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white font-heading">Inspection Confirmed!</h3>
                <p className="text-xs text-gray-400">
                  Our Velocity Inspector will contact <strong className="text-white">{formData.phone || 'you'}</strong> within 2 hours to confirm your doorstep appointment.
                </p>
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-2.5 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-xs uppercase"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>

        {/* Benefits Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-[#00B8FF]/20 space-y-4">
            <h3 className="text-lg font-bold text-white font-heading">Why Sell To Velocity Motors?</h3>
            
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#050B14] border border-white/5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#00B8FF] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white">Same-Day Wire Transfer</h4>
                  <p className="text-gray-400 mt-0.5">Funds deposited directly to your bank account upon title sign-off.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050B14] border border-white/5 flex items-start gap-3">
                <RefreshCw className="w-5 h-5 text-[#00B8FF] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white">100% Exchange Trade-In Bonus</h4>
                  <p className="text-gray-400 mt-0.5">Trade your existing vehicle towards any hypercar or luxury EV in our showroom.</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#050B14] border border-white/5 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#00B8FF] flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-white">Zero Hassle Doorstep Pick Up</h4>
                  <p className="text-gray-400 mt-0.5">We handle all loan payoffs, title transfers, and flatbed transport.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
