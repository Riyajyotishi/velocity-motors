import React from 'react';
import { ShieldCheck, CheckCircle2, Zap, Award } from 'lucide-react';

export default function InsurancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">PROTECTION SHIELD</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Zero-Depreciation Supercar Insurance
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Comprehensive protection plans designed for ultra-high-net-worth vehicles, track day coverage, and battery pack protection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Velocity Silver Shield", price: "$1,850/yr", features: ["Full Comprehensive Liability", "Glass & Carbon Replacement", "24/7 Towing Assist"] },
          { title: "Velocity Cyber Gold", price: "$2,950/yr", features: ["Zero Depreciation Coverage", "EV Battery Pack Replacement", "Engine & Hydro-lock Protect", "Track Day Rider Option"] },
          { title: "Velocity Platinum VIP", price: "$4,500/yr", features: ["100% Invoice Value Return", "Global International Transport", "Private Concierge Claim Handler", "Unlimited Courtesy Supercar"] }
        ].map((plan, i) => (
          <div key={i} className="glass-card p-8 rounded-3xl border border-[#00B8FF]/30 flex flex-col justify-between">
            <div>
              <ShieldCheck className="w-10 h-10 text-[#00B8FF] mb-4" />
              <h3 className="text-xl font-bold text-white font-heading">{plan.title}</h3>
              <span className="text-3xl font-extrabold text-[#00B8FF] font-mono block my-3">{plan.price}</span>
              <ul className="space-y-2.5 text-xs text-gray-300">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00C853]" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <button className="mt-8 w-full py-3.5 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-xs uppercase tracking-wider">
              Activate Coverage Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
