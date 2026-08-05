import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ArrowUpDown, ShieldCheck, Zap } from 'lucide-react';
import CarCard from '../components/CarCard';
import { CARS_DATA, BRANDS_LIST, BODY_TYPES } from '../data/cars';

export default function BuyCars({ onOpenTestDrive }) {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialFilter = searchParams.get('filter') || 'all';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [selectedBody, setSelectedBody] = useState('all');
  const [selectedFuel, setSelectedFuel] = useState('all');
  const [maxPrice, setMaxPrice] = useState(350000);
  const [sortBy, setSortBy] = useState('featured');

  const filteredCars = useMemo(() => {
    return CARS_DATA.filter(car => {
      // Search term filter
      const matchesSearch = !searchTerm || 
        car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.category.toLowerCase().includes(searchTerm.toLowerCase());

      // Brand filter
      const matchesBrand = selectedBrand === 'all' || car.brand.toLowerCase() === selectedBrand.toLowerCase();

      // Body type filter
      const matchesBody = selectedBody === 'all' || car.bodyType.toLowerCase().includes(selectedBody.toLowerCase()) || car.category.toLowerCase().includes(selectedBody.toLowerCase());

      // Fuel filter
      const matchesFuel = selectedFuel === 'all' || car.fuelType.toLowerCase().includes(selectedFuel.toLowerCase());

      // Price filter
      const matchesPrice = car.priceNumeric <= maxPrice;

      // Special Filter Params from URL
      let matchesSpecial = true;
      if (initialFilter === 'certified') matchesSpecial = car.isCertified;
      if (initialFilter === 'premium') matchesSpecial = car.isLuxury;
      if (initialFilter === 'best-deals') matchesSpecial = car.isBestDeal;

      return matchesSearch && matchesBrand && matchesBody && matchesFuel && matchesPrice && matchesSpecial;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.priceNumeric - b.priceNumeric;
      if (sortBy === 'price-high') return b.priceNumeric - a.priceNumeric;
      if (sortBy === 'hp') return parseInt(b.power) - parseInt(a.power);
      return b.rating - a.rating;
    });
  }, [searchTerm, selectedBrand, selectedBody, selectedFuel, maxPrice, sortBy, initialFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Page Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-[#00B8FF]/30 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">VELOCITY INVENTORY</span>
          <h1 className="text-3xl md:text-5xl font-bold text-white font-heading">
            Browse Supercars & Luxury EVs
          </h1>
          <p className="text-xs text-[#B8C2CC] mt-2 max-w-xl">
            Filter through our 100% telemetry verified collection. Includes doorstep delivery and instant financing.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/30 text-xs font-mono text-[#00B8FF]">
            {filteredCars.length} Vehicles Found
          </span>
        </div>
      </div>

      {/* Filter Toolbar & Controls */}
      <div className="glass-panel p-6 rounded-2xl border border-[#D9E3F0]/10 space-y-4">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search Porsche, EV, SUV, 1000 HP..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#050B14] border border-[#00B8FF]/20 focus:border-[#00B8FF] rounded-xl py-2.5 pl-10 pr-4 text-white text-xs outline-none"
            />
          </div>

          {/* Brand Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full bg-[#050B14] border border-[#00B8FF]/20 rounded-xl px-3 py-2.5 text-white text-xs outline-none"
            >
              <option value="all">All Brands</option>
              {BRANDS_LIST.map(b => (
                <option key={b.id} value={b.name}>{b.name}</option>
              ))}
            </select>
          </div>

          {/* Body Type Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedBody}
              onChange={(e) => setSelectedBody(e.target.value)}
              className="w-full bg-[#050B14] border border-[#00B8FF]/20 rounded-xl px-3 py-2.5 text-white text-xs outline-none"
            >
              <option value="all">All Body Types</option>
              {BODY_TYPES.map(bt => (
                <option key={bt.id} value={bt.name}>{bt.name}</option>
              ))}
            </select>
          </div>

          {/* Fuel Filter */}
          <div className="md:col-span-2">
            <select
              value={selectedFuel}
              onChange={(e) => setSelectedFuel(e.target.value)}
              className="w-full bg-[#050B14] border border-[#00B8FF]/20 rounded-xl px-3 py-2.5 text-white text-xs outline-none"
            >
              <option value="all">All Powertrains</option>
              <option value="electric">Pure Electric (EV)</option>
              <option value="petrol">Petrol / Hybrid</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-[#050B14] border border-[#00B8FF]/20 rounded-xl px-3 py-2.5 text-[#00B8FF] font-bold text-xs outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="hp">Max Horsepower</option>
            </select>
          </div>

        </div>

        {/* Max Price Slider */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2 border-t border-white/5">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-xs font-mono text-[#B8C2CC]">Max Price: <strong className="text-white">${maxPrice.toLocaleString()}</strong></span>
            <input
              type="range"
              min="30000"
              max="350000"
              step="10000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-48 h-1.5 bg-[#050B14] rounded-lg appearance-none cursor-pointer accent-[#00B8FF]"
            />
          </div>

          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedBrand('all');
              setSelectedBody('all');
              setSelectedFuel('all');
              setMaxPrice(350000);
              setSortBy('featured');
            }}
            className="text-xs text-gray-400 hover:text-[#00B8FF] underline"
          >
            Reset Filters
          </button>
        </div>

      </div>

      {/* Vehicles Grid */}
      {filteredCars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map(car => (
            <CarCard key={car.id} car={car} onOpenTestDrive={onOpenTestDrive} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass-panel rounded-3xl border border-gray-800 space-y-4">
          <p className="text-lg text-white font-heading">No vehicles match your criteria</p>
          <p className="text-xs text-gray-400">Try adjusting your price range or filter selections.</p>
        </div>
      )}

    </div>
  );
}
