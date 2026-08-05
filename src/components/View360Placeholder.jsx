import React, { useState, useRef } from 'react';
import { RotateCw, Eye, Sun, Moon, Sparkles, Layers, Sliders } from 'lucide-react';

export default function View360Placeholder({ car }) {
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [viewMode, setViewMode] = useState('exterior'); // 'exterior' or 'interior'
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);

  const images = car?.gallery && car.gallery.length > 0 ? car.gallery : [
    car.image,
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1600&q=80"
  ];

  const interiorImage = "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80";

  const handleMouseDown = (e) => {
    setDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    const deltaX = e.clientX - startX.current;
    if (Math.abs(deltaX) > 40) {
      if (deltaX > 0) {
        setActiveAngleIndex((prev) => (prev + 1) % images.length);
      } else {
        setActiveAngleIndex((prev) => (prev - 1 + images.length) % images.length);
      }
      startX.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  return (
    <div className="glass-panel rounded-3xl p-4 md:p-6 border border-[#00B8FF]/30 relative overflow-hidden">
      
      {/* Top Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 z-10 relative">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#00B8FF]/20 text-[#00B8FF] text-[10px] font-mono uppercase tracking-widest border border-[#00B8FF]/40 inline-flex items-center gap-1.5">
            <RotateCw className="w-3 h-3 animate-spin" /> Interactive 360° Cyber Studio
          </span>
          <h3 className="text-lg md:text-xl font-bold text-white font-heading mt-1">
            {viewMode === 'exterior' ? `${car.name} 360° Perspective` : `${car.name} Cockpit Telemetry`}
          </h3>
        </div>

        {/* View mode toggle pills */}
        <div className="flex items-center gap-2 bg-[#050B14] p-1.5 rounded-2xl border border-[#00B8FF]/20">
          <button
            onClick={() => setViewMode('exterior')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'exterior' ? 'bg-[#00B8FF] text-[#050B14]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Exterior 360°
          </button>
          <button
            onClick={() => setViewMode('interior')}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              viewMode === 'interior' ? 'bg-[#00B8FF] text-[#050B14]' : 'text-gray-400 hover:text-white'
            }`}
          >
            Cockpit Interior
          </button>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div 
        className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none bg-[#050B14] border border-[#D9E3F0]/10"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <img 
          src={viewMode === 'exterior' ? images[activeAngleIndex] : interiorImage} 
          alt="360 view"
          className="w-full h-full object-cover object-center transition-all duration-300"
        />

        {/* Cyber Grid Lines & Headlight Effect Overlay */}
        {headlightsOn && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#00B8FF]/10 via-transparent to-[#3CCBFF]/10 pointer-events-none mix-blend-screen"></div>
        )}

        {/* Drag Hint overlay */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-[#050B14]/80 backdrop-blur-md border border-[#00B8FF]/30 text-xs text-[#00B8FF] font-mono flex items-center gap-2 pointer-events-none">
          <RotateCw className="w-3.5 h-3.5" /> Drag horizontally to rotate perspective (Angle {activeAngleIndex + 1}/{images.length})
        </div>

        {/* Headlights Toggle Button */}
        <button
          onClick={() => setHeadlightsOn(!headlightsOn)}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#050B14]/80 backdrop-blur-md text-white border border-[#00B8FF]/30 hover:border-[#00B8FF] transition-all text-xs flex items-center gap-1.5"
        >
          <Sun className="w-4 h-4 text-[#00B8FF]" /> {headlightsOn ? 'Matrix LED On' : 'Headlights Off'}
        </button>
      </div>

      {/* Angle Thumbnails Picker */}
      {viewMode === 'exterior' && (
        <div className="flex items-center justify-center gap-3 mt-4">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveAngleIndex(idx)}
              className={`w-16 h-10 rounded-xl overflow-hidden border-2 transition-all ${
                activeAngleIndex === idx 
                  ? 'border-[#00B8FF] scale-105 shadow-md shadow-[#00B8FF]/30' 
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <img src={img} alt={`Angle ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
