import React, { useState } from 'react';
import { DollarSign, ShieldCheck, CheckCircle2, Zap, ArrowRight, Calculator } from 'lucide-react';
import EmiCalculatorWidget from '../components/EmiCalculatorWidget';

export default function FinancePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Banner */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">SUPERCAR FINANCING</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Instant Pre-Approved Luxury Car Finance
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Low APR starting from 4.29%. Zero hidden fees, flexible tenure up to 84 months, balloon payment customization.
        </p>
      </div>

      <EmiCalculatorWidget initialPrice={185000} />

      {/* Finance Application Form */}
      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30 max-w-3xl mx-auto">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-xl font-bold text-white font-heading mb-4">Apply for Pre-Approved Finance</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Full Legal Name</label>
                <input type="text" required placeholder="Alex Turner" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Email Address</label>
                <input type="email" required placeholder="alex@domain.com" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Phone Number</label>
                <input type="tel" required placeholder="+1 (555) 000-0000" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1">Requested Loan Amount</label>
                <input type="text" required placeholder="$150,000" className="w-full bg-[#050B14] border border-[#00B8FF]/30 rounded-xl px-4 py-3 text-white text-xs outline-none" />
              </div>
            </div>

            <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30">
              Submit Instant Pre-Approval Application
            </button>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#00C853] mx-auto animate-bounce" />
            <h3 className="text-2xl font-bold text-white font-heading">Application Pre-Approved!</h3>
            <p className="text-xs text-gray-400">Our senior financial desk officer will issue your official approval letter within 15 minutes.</p>
          </div>
        )}
      </div>

    </div>
  );
}
