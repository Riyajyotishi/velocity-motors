import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Zap } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <Zap className="w-16 h-16 text-[#00B8FF] animate-pulse" />
      <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest">404 - SECTOR NOT FOUND</span>
      <h1 className="text-4xl md:text-6xl font-bold text-white font-heading">
        Vehicle Telemetry Off Course
      </h1>
      <p className="text-xs text-[#B8C2CC] max-w-md">
        The page or supercar route you requested does not exist in our digital showroom catalogue.
      </p>
      <Link
        to="/"
        className="px-8 py-3.5 rounded-xl bg-[#00B8FF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:bg-[#3CCBFF] transition-all flex items-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Showroom Home
      </Link>
    </div>
  );
}
