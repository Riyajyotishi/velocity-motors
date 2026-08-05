import React from 'react';
import EmiCalculatorWidget from '../components/EmiCalculatorWidget';

export default function EmiCalculatorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">FINANCIAL CALCULATOR</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Supercar EMI & Loan Cost Simulator
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Simulate exact monthly installments, interest breakdown, and down payment options across all Velocity Motors vehicles.
        </p>
      </div>

      <EmiCalculatorWidget initialPrice={185000} />
    </div>
  );
}
