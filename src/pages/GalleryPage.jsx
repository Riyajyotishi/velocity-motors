import React from 'react';
import View360Placeholder from '../components/View360Placeholder';
import { CARS_DATA } from '../data/cars';

export default function GalleryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">HIGH RESOLUTION STUDIO</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Velocity Cyber Studio Gallery
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Explore high-definition 4K photography, aerofoil designs, and interactive 360 degree virtual vehicle spins.
        </p>
      </div>

      <View360Placeholder car={CARS_DATA[0]} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80"
        ].map((img, i) => (
          <div key={i} className="glass-card aspect-[16/10] rounded-2xl overflow-hidden border border-[#00B8FF]/20 group">
            <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          </div>
        ))}
      </div>

    </div>
  );
}
