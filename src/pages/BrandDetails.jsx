import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Globe, Zap, ArrowRight } from 'lucide-react';
import CarCard from '../components/CarCard';
import { BRANDS_LIST, CARS_DATA } from '../data/cars';

export default function BrandDetails({ onOpenTestDrive }) {
  const { brandId } = useParams();

  const brand = BRANDS_LIST.find(b => b.id === brandId) || BRANDS_LIST[0];
  const brandCars = CARS_DATA.filter(c => c.brand.toLowerCase() === brand.name.toLowerCase() || c.brand.toLowerCase().includes(brand.id.toLowerCase()));
  const displayCars = brandCars.length > 0 ? brandCars : CARS_DATA.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <Link to="/brands" className="inline-flex items-center gap-2 text-xs text-[#00B8FF] hover:underline font-mono">
        <ArrowLeft className="w-4 h-4" /> Back to Brands
      </Link>

      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold text-4xl">
            {brand.name.charAt(0)}
          </div>
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block">{brand.origin} Automaker</span>
            <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">{brand.name}</h1>
            <p className="text-xs text-gray-400 italic mt-1 font-mono">"{brand.tag}"</p>
          </div>
        </div>

        <div className="px-5 py-3 rounded-2xl bg-[#050B14] border border-[#00B8FF]/30 text-xs font-mono text-[#00B8FF]">
          {displayCars.length} Showroom Models
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white font-heading mb-6">{brand.name} Showroom Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCars.map(car => (
            <CarCard key={car.id} car={car} onOpenTestDrive={onOpenTestDrive} />
          ))}
        </div>
      </div>

    </div>
  );
}
