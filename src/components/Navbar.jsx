import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ChevronDown, Search, Menu, X, Phone, Calendar, Zap, Crown, Shield, 
  Car, Sparkles, SlidersHorizontal, Calculator, Award, ArrowRight
} from 'lucide-react';
import { BRANDS_LIST, BODY_TYPES, SERVICES_LIST } from '../data/cars';

export default function Navbar({ onOpenTestDrive }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchModalOpen(false);
      navigate(`/buy-cars?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      {/* Top Banner Telemetry Bar */}
      <div className="bg-[#050B14] border-b border-[#00B8FF]/10 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[#B8C2CC]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#00B8FF]">
              <span className="w-2 h-2 rounded-full bg-[#00B8FF] animate-pulse"></span>
              VELOCITY CYBER SHOWROOM OPEN 24/7
            </span>
            <span>Tel: +1 (800) 835-6248</span>
            <span>Flagship: 100 Cybernetic Way, Silicon Valley</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/sell-car" className="hover:text-[#00B8FF] transition-colors">Sell Your Car</Link>
            <span className="text-gray-700">|</span>
            <Link to="/finance" className="hover:text-[#00B8FF] transition-colors">Instant Finance</Link>
            <span className="text-gray-700">|</span>
            <Link to="/faqs" className="hover:text-[#00B8FF] transition-colors">Support & FAQs</Link>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3 shadow-2xl' : 'bg-[#050B14]/80 backdrop-blur-md py-4 border-b border-[#D9E3F0]/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00B8FF] to-[#0F1724] p-[1px] shadow-lg shadow-[#00B8FF]/20">
              <div className="w-full h-full bg-[#050B14] rounded-xl flex items-center justify-center group-hover:bg-[#0F1724] transition-colors">
                <Zap className="w-5 h-5 text-[#00B8FF] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <span className="text-xl md:text-2xl font-bold tracking-tight text-white font-heading tracking-wider">
                VELOCITY<span className="text-[#00B8FF]">MOTORS</span>
              </span>
              <span className="block text-[9px] text-[#3CCBFF] tracking-[0.25em] uppercase -mt-1 font-mono">
                NEXT-GEN AUTOMOTIVE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link 
              to="/" 
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-[#00B8FF] ${
                location.pathname === '/' ? 'text-[#00B8FF]' : 'text-[#D9E3F0]'
              }`}
            >
              Home
            </Link>

            {/* Buy Cars Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('buy')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#D9E3F0] hover:text-[#00B8FF] transition-colors">
                Buy Cars <ChevronDown className="w-3.5 h-3.5 text-[#00B8FF]" />
              </button>
              
              {activeDropdown === 'buy' && (
                <div className="absolute top-full left-0 w-64 glass-panel rounded-2xl p-3 shadow-2xl border border-[#00B8FF]/20 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="space-y-1">
                    <Link to="/buy-cars" className="block px-3 py-2 text-xs font-semibold text-white hover:bg-[#00B8FF]/10 rounded-lg text-[#00B8FF]">Browse All Cars</Link>
                    <Link to="/buy-cars?filter=certified" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Certified Cars (220-Point Checked)</Link>
                    <Link to="/buy-cars?filter=premium" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Premium Collection</Link>
                    <Link to="/category/luxury" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Luxury Supercars</Link>
                    <Link to="/category/electric" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Electric Collection (EVs)</Link>
                    <Link to="/buy-cars?filter=best-deals" className="block px-3 py-2 text-xs text-[#00C853] hover:bg-[#00C853]/10 rounded-lg">Best Value Deals</Link>
                    <div className="border-t border-[#D9E3F0]/10 my-1"></div>
                    <Link to="/compare" className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#3CCBFF] hover:bg-[#00B8FF]/10 rounded-lg">
                      <SlidersHorizontal className="w-3.5 h-3.5" /> Compare Cars Side-by-Side
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link 
              to="/sell-car" 
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-[#00B8FF] ${
                location.pathname === '/sell-car' ? 'text-[#00B8FF]' : 'text-[#D9E3F0]'
              }`}
            >
              Sell Car
            </Link>

            {/* Body Types Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('types')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#D9E3F0] hover:text-[#00B8FF] transition-colors">
                Body Types <ChevronDown className="w-3.5 h-3.5 text-[#00B8FF]" />
              </button>
              
              {activeDropdown === 'types' && (
                <div className="absolute top-full left-0 w-72 glass-panel rounded-2xl p-4 shadow-2xl border border-[#00B8FF]/20 grid grid-cols-2 gap-2 animate-in fade-in duration-200">
                  {BODY_TYPES.map(type => (
                    <Link 
                      key={type.id}
                      to={`/category/${type.id}`}
                      className="p-2 rounded-lg hover:bg-[#151F2E] border border-transparent hover:border-[#00B8FF]/20 transition-all flex flex-col"
                    >
                      <span className="text-xs font-semibold text-white">{type.name}</span>
                      <span className="text-[10px] text-[#00B8FF]">{type.count}+ Available</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Brands Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('brands')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#D9E3F0] hover:text-[#00B8FF] transition-colors">
                Brands <ChevronDown className="w-3.5 h-3.5 text-[#00B8FF]" />
              </button>
              
              {activeDropdown === 'brands' && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[480px] glass-panel rounded-2xl p-4 shadow-2xl border border-[#00B8FF]/20 grid grid-cols-3 gap-2 animate-in fade-in duration-200">
                  {BRANDS_LIST.map(b => (
                    <Link
                      key={b.id}
                      to={`/brands/${b.id}`}
                      className="p-2.5 rounded-xl hover:bg-[#151F2E] border border-transparent hover:border-[#00B8FF]/30 transition-all flex items-center gap-2 group"
                    >
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold text-white group-hover:bg-[#00B8FF] group-hover:text-black transition-colors">
                        {b.name.charAt(0)}
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-medium text-white truncate">{b.name}</p>
                        <p className="text-[9px] text-[#B8C2CC]">{b.totalModels} Models</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/category/electric" 
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#00B8FF] hover:text-[#3CCBFF] transition-colors"
            >
              <Zap className="w-3.5 h-3.5" /> Electric
            </Link>

            <Link 
              to="/category/luxury" 
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#D9E3F0] hover:text-[#00B8FF] transition-colors"
            >
              <Crown className="w-3.5 h-3.5 text-blue-400" /> Luxury
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#D9E3F0] hover:text-[#00B8FF] transition-colors">
                Services <ChevronDown className="w-3.5 h-3.5 text-[#00B8FF]" />
              </button>
              
              {activeDropdown === 'services' && (
                <div className="absolute top-full right-0 w-80 glass-panel rounded-2xl p-3 shadow-2xl border border-[#00B8FF]/20 animate-in fade-in duration-200">
                  <div className="space-y-1">
                    <Link to="/services" className="block px-3 py-2 text-xs font-semibold text-[#00B8FF] hover:bg-[#00B8FF]/10 rounded-lg">All Cyber Services</Link>
                    <Link to="/finance" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Car Finance & Loans</Link>
                    <Link to="/insurance" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Insurance Protection</Link>
                    <Link to="/emi-calculator" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">EMI Calculator</Link>
                    <Link to="/book-service" className="block px-3 py-2 text-xs text-[#B8C2CC] hover:text-white hover:bg-[#151F2E] rounded-lg">Book Service Maintenance</Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/offers" className="px-3 py-2 text-sm font-medium text-[#00C853] hover:text-green-400 transition-colors">
              Offers
            </Link>

          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={() => setSearchModalOpen(true)}
              className="p-2.5 rounded-xl bg-[#151F2E] text-[#B8C2CC] hover:text-white hover:bg-[#0F1724] border border-[#D9E3F0]/10 hover:border-[#00B8FF]/40 transition-all"
              title="Search Vehicles"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenTestDrive ? onOpenTestDrive() : navigate('/book-test-drive')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-lg shadow-[#00B8FF]/25 hover:shadow-[#00B8FF]/40 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Test Drive
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button 
              onClick={() => setSearchModalOpen(true)}
              className="p-2 rounded-lg bg-[#151F2E] text-[#B8C2CC]"
            >
              <Search className="w-5 h-5" />
            </button>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#151F2E] text-[#00B8FF]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-[#050B14]/95 backdrop-blur-2xl flex flex-col p-6 overflow-y-auto animate-in fade-in duration-200">
          <div className="flex justify-between items-center mb-6 border-b border-[#00B8FF]/20 pb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-[#00B8FF]" />
              <span className="text-xl font-bold text-white font-heading">VELOCITY<span className="text-[#00B8FF]">MOTORS</span></span>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-1 space-y-4">
            <Link to="/" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Home</Link>
            <Link to="/buy-cars" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Buy Cars</Link>
            <Link to="/sell-car" className="block py-2 text-lg font-semibold text-[#00B8FF] border-b border-gray-800">Sell Car</Link>
            <Link to="/brands" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Brands</Link>
            <Link to="/category/suv" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">SUVs</Link>
            <Link to="/category/electric" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Electric Cars</Link>
            <Link to="/category/luxury" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Luxury Cars</Link>
            <Link to="/category/sports" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Sports Cars</Link>
            <Link to="/category/commercial" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Commercial Vehicles</Link>
            <Link to="/compare" className="block py-2 text-lg font-semibold text-[#3CCBFF] border-b border-gray-800">Compare Cars</Link>
            <Link to="/finance" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Finance & EMI</Link>
            <Link to="/services" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Services</Link>
            <Link to="/offers" className="block py-2 text-lg font-semibold text-[#00C853] border-b border-gray-800">Offers</Link>
            <Link to="/gallery" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Gallery</Link>
            <Link to="/blogs" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Blogs</Link>
            <Link to="/reviews" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Reviews</Link>
            <Link to="/contact" className="block py-2 text-lg font-semibold text-white border-b border-gray-800">Contact</Link>
          </div>

          <div className="pt-6 space-y-3">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenTestDrive) onOpenTestDrive();
                else navigate('/book-test-drive');
              }}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-center uppercase tracking-wider text-sm shadow-lg shadow-[#00B8FF]/30"
            >
              Book Test Drive Now
            </button>
          </div>
        </div>
      )}

      {/* Global Vehicle Search Modal Overlay */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#050B14]/90 backdrop-blur-xl flex items-start justify-center pt-24 px-4">
          <div className="w-full max-w-2xl glass-panel p-6 rounded-3xl border border-[#00B8FF]/40 shadow-2xl relative">
            <button 
              onClick={() => setSearchModalOpen(false)} 
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="text-xl font-bold text-white mb-4 font-heading flex items-center gap-2">
              <Search className="w-5 h-5 text-[#00B8FF]" /> Search Velocity Catalogue
            </h3>

            <form onSubmit={handleSearchSubmit} className="relative mb-6">
              <input
                type="text"
                placeholder="Search Porsche, Electric, SUV, 911 GT3, Lucid..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-[#050B14] border border-[#00B8FF]/30 focus:border-[#00B8FF] rounded-2xl py-4 pl-5 pr-14 text-white text-base outline-none transition-all placeholder:text-gray-500"
              />
              <button 
                type="submit" 
                className="absolute right-3 top-3 bottom-3 px-4 bg-[#00B8FF] text-[#050B14] font-bold rounded-xl flex items-center justify-center hover:bg-[#3CCBFF]"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-2 text-xs">
              <span className="text-gray-400 py-1">Popular searches:</span>
              <button onClick={() => { setSearchQuery('Porsche'); navigate('/buy-cars?search=Porsche'); setSearchModalOpen(false); }} className="px-3 py-1 bg-[#151F2E] hover:bg-[#00B8FF]/20 text-[#3CCBFF] rounded-full">Porsche 911</button>
              <button onClick={() => { setSearchQuery('Electric'); navigate('/buy-cars?search=Electric'); setSearchModalOpen(false); }} className="px-3 py-1 bg-[#151F2E] hover:bg-[#00B8FF]/20 text-[#3CCBFF] rounded-full">Electric Supercars</button>
              <button onClick={() => { setSearchQuery('Lucid'); navigate('/buy-cars?search=Lucid'); setSearchModalOpen(false); }} className="px-3 py-1 bg-[#151F2E] hover:bg-[#00B8FF]/20 text-[#3CCBFF] rounded-full">Lucid Sapphire</button>
              <button onClick={() => { setSearchQuery('SUV'); navigate('/buy-cars?search=SUV'); setSearchModalOpen(false); }} className="px-3 py-1 bg-[#151F2E] hover:bg-[#00B8FF]/20 text-[#3CCBFF] rounded-full">Luxury SUV</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
