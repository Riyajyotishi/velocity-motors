import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS_LIST } from '../data/cars';

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CLIENT HELP DESK</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Frequently Asked Questions
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Everything you need to know about certified vehicle inspections, doorstep test drives, and financing.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS_LIST.map((faq, idx) => (
          <div key={idx} className="glass-panel rounded-2xl border border-[#00B8FF]/20 overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className="w-full p-6 text-left flex justify-between items-center text-white font-heading font-bold text-base hover:text-[#00B8FF] transition-colors"
            >
              <span>{faq.q}</span>
              <ChevronDown className={`w-5 h-5 text-[#00B8FF] transition-transform ${openIndex === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === idx && (
              <div className="px-6 pb-6 text-xs text-[#B8C2CC] leading-relaxed border-t border-white/5 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
