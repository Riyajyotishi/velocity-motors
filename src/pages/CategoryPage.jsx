import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import CarCard from '../components/CarCard';
import { CARS_DATA, BODY_TYPES } from '../data/cars';

export default function CategoryPage({ onOpenTestDrive }) {
  const { categorySlug } = useParams();

  const categoryMeta = BODY_TYPES.find(b => b.id === categorySlug) || {
    id: categorySlug,
    name: categorySlug ? categorySlug.toUpperCase() + " Collection" : "Vehicles",
    count: 24,
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80"
  };

  const categoryCars = CARS_DATA.filter(c => {
    const slug = (categorySlug || '').toLowerCase();
    return c.category.toLowerCase().includes(slug) || 
           c.bodyType.toLowerCase().includes(slug) || 
           c.subBodyType.toLowerCase().includes(slug);
  });

  const displayCars = categoryCars.length > 0 ? categoryCars : CARS_DATA;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <Link to="/buy-cars" className="inline-flex items-center gap-2 text-xs text-[#00B8FF] hover:underline font-mono">
        <ArrowLeft className="w-4 h-4" /> Back to All Vehicles
      </Link>

      {/* Hero Category Banner */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#00B8FF]/30 relative overflow-hidden flex flex-col justify-end aspect-[21/8]">
        <img src={categoryMeta.image} alt={categoryMeta.name} className="absolute inset-0 w-full h-full object-cover object-center brightness-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/60 to-transparent"></div>
        
        <div className="relative z-10">
          <span className="px-3 py-1 rounded-full bg-[#00B8FF]/20 text-[#00B8FF] text-xs font-mono font-bold uppercase tracking-wider border border-[#00B8FF]/40 mb-2 inline-block">
            {categoryMeta.count}+ Available
          </span>
          <h1 className="text-3xl sm:text-6xl font-bold text-white font-heading">{categoryMeta.name}</h1>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-white font-heading mb-6">Available Vehicles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCars.map(car => (
            <CarCard key={car.id} car={car} onOpenTestDrive={onOpenTestDrive} />
          ))}
        </div>
      </div>

    </div>
  );
}
