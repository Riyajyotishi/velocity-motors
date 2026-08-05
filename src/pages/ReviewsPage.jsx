import React from 'react';
import { Star, Award, CheckCircle2 } from 'lucide-react';
import { REVIEWS_LIST } from '../data/cars';

export default function ReviewsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">VERIFIED CLIENT TESTIMONIALS</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          What Supercar Owners Say
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Read genuine reviews from race drivers, AI robotics founders, venture capitalists, and luxury automotive collectors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {REVIEWS_LIST.map(rev => (
          <div key={rev.id} className="glass-card p-8 rounded-3xl border border-[#00B8FF]/20 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-full object-cover border border-[#00B8FF]/40" />
                  <div>
                    <h4 className="text-base font-bold text-white font-heading">{rev.name}</h4>
                    <p className="text-xs text-[#00B8FF] font-mono">{rev.role}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-1 text-[#00B8FF] mb-3">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#00B8FF]" />
                ))}
              </div>

              <p className="text-xs text-[#B8C2CC] leading-relaxed italic">"{rev.comment}"</p>
            </div>

            <div className="pt-4 border-t border-white/5 text-[10px] text-gray-400 font-mono">
              Vehicle Purchased: <strong className="text-white">{rev.carPurchased}</strong>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
