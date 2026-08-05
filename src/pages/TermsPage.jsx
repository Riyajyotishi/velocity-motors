import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-white font-heading">Terms of Service</h1>
      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/20 text-xs text-[#B8C2CC] leading-relaxed space-y-4 font-sans">
        <p>By accessing Velocity Motors, reserving a vehicle, or booking a doorstep test drive, you agree to comply with our global terms of service.</p>
        <h3 className="text-sm font-bold text-white font-heading">Doorstep Test Drive Terms</h3>
        <p>Doorstep test drive participants must hold a valid driver's license and be 21 years of age or older for hypercar categories exceeding 600 HP.</p>
        <h3 className="text-sm font-bold text-white font-heading">Vehicle Valuation Guarantee</h3>
        <p>Valuation estimates calculated online are subject to physical verification of odometer reading and frame integrity by our certified inspector.</p>
      </div>
    </div>
  );
}
