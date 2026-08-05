import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-bold text-white font-heading">Privacy Policy</h1>
      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/20 text-xs text-[#B8C2CC] leading-relaxed space-y-4 font-sans">
        <p>At Velocity Motors, we take data privacy and client confidentiality seriously. All personal information provided for test drives, vehicle financing, or valuation is encrypted using AES-256 standards.</p>
        <h3 className="text-sm font-bold text-white font-heading">Information We Collect</h3>
        <p>We collect information required to complete vehicle titling, doorstep deliveries, and financial pre-approvals. We do not sell your personal telemetry data to third parties.</p>
        <h3 className="text-sm font-bold text-white font-heading">Digital Telemetry Security</h3>
        <p>Vehicle telemetry logs accessed during 360 virtual showroom interactions are anonymized to optimize platform performance.</p>
      </div>
    </div>
  );
}
