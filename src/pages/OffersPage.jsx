import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, Sparkles, ArrowRight, Zap, Gift } from 'lucide-react';

export default function OffersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00C853] uppercase tracking-widest block mb-1">EXCLUSIVE VIP DEALS</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Velocity Limited-Time Automobile Offers
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Take advantage of limited-availability financing subsidies, complimentary ceramic coatings, and high-value trade-in bonuses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { title: "$10,000 EV Federal & Velocity Subsidy", tag: "ELECTRIC VEHICLES", desc: "Applicable on Porsche Apex GT, Lucid Air Sapphire & BMW i7 M70.", expiry: "Valid till end of month" },
          { title: "Complimentary 9H Titanium Ceramic Coating", tag: "CERAMIC PROTECTION", desc: "Free $2,500 ceramic protection coat on every certified supercar purchase.", expiry: "First 50 buyers this month" },
          { title: "0% APR Financing for 24 Months", tag: "FINANCE SPECIAL", desc: "Zero interest rate for qualified private banking clients on select inventory.", expiry: "Limited allocation" },
          { title: "$5,000 Instant Trade-in Value Bonus", tag: "CAR EXCHANGE", desc: "Extra $5,000 added directly on top of your existing vehicle's evaluation price.", expiry: "Active offer" }
        ].map((off, i) => (
          <div key={i} className="glass-card p-8 rounded-3xl border border-[#00C853]/40 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C853]/10 rounded-full blur-2xl pointer-events-none"></div>

            <div>
              <span className="px-3 py-1 rounded-full bg-[#00C853]/20 text-[#00C853] text-[10px] font-mono font-bold uppercase tracking-wider border border-[#00C853]/50 inline-block mb-3">
                {off.tag}
              </span>
              <h3 className="text-2xl font-bold text-white font-heading">{off.title}</h3>
              <p className="text-xs text-[#B8C2CC] mt-2 leading-relaxed">{off.desc}</p>
              <span className="text-[10px] text-gray-400 font-mono block mt-4">• {off.expiry}</span>
            </div>

            <Link
              to="/buy-cars"
              className="mt-6 py-3 px-6 rounded-xl bg-gradient-to-r from-[#00C853] to-emerald-400 text-black font-bold text-xs uppercase tracking-wider text-center inline-flex items-center justify-center gap-2"
            >
              Claim VIP Offer <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>

    </div>
  );
}
