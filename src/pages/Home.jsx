import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, Calendar, ArrowRight, ShieldCheck, Award, CheckCircle2, 
  Crown, Sliders, Star, TrendingUp, Sparkles, Phone, Compass, RotateCw
} from 'lucide-react';

import CarCard from '../components/CarCard';
import EmiCalculatorWidget from '../components/EmiCalculatorWidget';
import View360Placeholder from '../components/View360Placeholder';
import { CARS_DATA, BRANDS_LIST, BODY_TYPES, SERVICES_LIST, REVIEWS_LIST, BLOGS_LIST } from '../data/cars';

export default function Home({ onOpenTestDrive }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  const featuredCars = CARS_DATA.filter(c => c.isFeatured);
  const newArrivals = CARS_DATA.filter(c => c.isNewArrival);
  const electricCars = CARS_DATA.filter(c => c.category === 'Electric Cars');
  const luxuryCars = CARS_DATA.filter(c => c.isLuxury);
  const suvCars = CARS_DATA.filter(c => c.category === 'SUV');
  const sportsCars = CARS_DATA.filter(c => c.category === 'Sports Cars');

  const displayCars = activeTab === 'all' ? CARS_DATA : CARS_DATA.filter(c => c.category.toLowerCase().includes(activeTab) || c.bodyType.toLowerCase().includes(activeTab));

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. Ultra-wide Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden border-b border-[#00B8FF]/20 pt-12">
        {/* Luxury Background Image with Dark Vignette & Cyber Glow */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=2000&q=80" 
            alt="Velocity Motors Hero" 
            className="w-full h-full object-cover object-center brightness-50 contrast-125 scale-105 animate-pulse-glow"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B14] via-transparent to-[#050B14]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00B8FF]/10 border border-[#00B8FF]/30 backdrop-blur-md text-[#00B8FF] text-xs font-mono uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-[#00B8FF]" /> NEXT-GEN AUTOMOTIVE EXPERIENCE
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white font-heading tracking-tight leading-none text-gradient-white"
          >
            THE FUTURE OF <br className="hidden sm:inline" />
            <span className="text-gradient-cyan">AUTOMOTIVE LUXURY</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-[#B8C2CC] max-w-2xl mx-auto font-sans font-light leading-relaxed"
          >
            Explore zero-emission hypercars, executive electric sedans, and track-engineered supercars with doorstep test drives and instant digital financing.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => onOpenTestDrive ? onOpenTestDrive() : navigate('/book-test-drive')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#00B8FF] to-[#3CCBFF] text-[#050B14] font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-all shadow-xl shadow-[#00B8FF]/30 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Home Test Drive
            </button>

            <Link
              to="/buy-cars"
              className="px-8 py-4 rounded-2xl glass-panel text-white font-bold text-xs uppercase tracking-widest border border-[#D9E3F0]/20 hover:border-[#00B8FF] hover:bg-[#00B8FF]/10 transition-all flex items-center gap-2"
            >
              Explore Vehicles <ArrowRight className="w-4 h-4 text-[#00B8FF]" />
            </Link>
          </motion.div>

          {/* Hero Telemetry Stats */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-white/10 text-left font-mono">
            <div className="p-3">
              <span className="text-2xl md:text-3xl font-bold text-white font-heading">100%</span>
              <span className="block text-[11px] text-[#00B8FF]">Certified Telemetry Check</span>
            </div>
            <div className="p-3 border-l border-white/10">
              <span className="text-2xl md:text-3xl font-bold text-white font-heading">1,237 HP</span>
              <span className="block text-[11px] text-[#00B8FF]">Peak Electric Performance</span>
            </div>
            <div className="p-3 border-l border-white/10">
              <span className="text-2xl md:text-3xl font-bold text-white font-heading">1.89s</span>
              <span className="block text-[11px] text-[#00B8FF]">0-60 MPH Acceleration</span>
            </div>
            <div className="p-3 border-l border-white/10">
              <span className="text-2xl md:text-3xl font-bold text-white font-heading">24/7</span>
              <span className="block text-[11px] text-[#00B8FF]">VIP Doorstep Delivery</span>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Featured Brands Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">AUTOMOTIVE MARQUES</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">Featured Global Brands</h2>
          </div>
          <Link to="/brands" className="text-xs font-bold text-[#00B8FF] hover:underline flex items-center gap-1 uppercase tracking-wider">
            View All Brands <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {BRANDS_LIST.slice(0, 12).map(brand => (
            <Link
              key={brand.id}
              to={`/brands/${brand.id}`}
              className="glass-card p-5 rounded-2xl border border-[#D9E3F0]/10 hover:border-[#00B8FF]/40 text-center group flex flex-col items-center justify-center gap-3 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-[#00B8FF]/20 flex items-center justify-center text-white font-bold text-lg group-hover:text-[#00B8FF] transition-colors border border-white/10">
                {brand.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors">{brand.name}</h3>
                <span className="text-[10px] text-[#B8C2CC]">{brand.totalModels} Models</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Browse by Body Type */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CATEGORIES</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">Browse by Body Type</h2>
          </div>
          <Link to="/buy-cars" className="text-xs font-bold text-[#00B8FF] hover:underline flex items-center gap-1 uppercase tracking-wider">
            View All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BODY_TYPES.map(type => (
            <Link
              key={type.id}
              to={`/category/${type.id}`}
              className="glass-card rounded-2xl overflow-hidden group border border-[#D9E3F0]/10 hover:border-[#00B8FF]/40 relative aspect-[16/9] flex flex-col justify-end p-6"
            >
              <img 
                src={type.image} 
                alt={type.name} 
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 brightness-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050B14] via-[#050B14]/40 to-transparent"></div>
              
              <div className="relative z-10">
                <span className="px-2.5 py-1 rounded-full bg-[#00B8FF]/20 text-[#00B8FF] text-[10px] font-mono font-bold uppercase tracking-wider border border-[#00B8FF]/40 mb-2 inline-block">
                  {type.count}+ Models
                </span>
                <h3 className="text-xl font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors">{type.name}</h3>
                <p className="text-xs text-gray-300 mt-1 flex items-center gap-1">
                  Explore Collection <ArrowRight className="w-3.5 h-3.5 text-[#00B8FF] group-hover:translate-x-1 transition-transform" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Interactive 360° Studio Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">INTERACTIVE EXPERIENCE</span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">360° Cyber Virtual Showroom</h2>
        </div>
        <View360Placeholder car={CARS_DATA[0]} />
      </section>

      {/* 5. Featured Cars Tabs & Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CURATED VEHICLES</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">Featured Supercars & EVs</h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 bg-[#0F1724] p-1.5 rounded-2xl border border-[#00B8FF]/20">
            {['all', 'electric', 'luxury', 'sports', 'suv'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab 
                    ? 'bg-[#00B8FF] text-[#050B14] shadow-md shadow-[#00B8FF]/30' 
                    : 'text-[#B8C2CC] hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCars.map(car => (
            <CarCard key={car.id} car={car} onOpenTestDrive={onOpenTestDrive} />
          ))}
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-[#00B8FF]/30">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">THE VELOCITY PROMISE</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">Why Choose Velocity Motors</h2>
            <p className="text-xs text-gray-400 mt-2">Setting global benchmarks for automobile verification, luxury logistics, and customer transparency.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Certified Vehicles", desc: "220-point digital telemetry & structural laser alignment check." },
              { title: "Transparent Pricing", desc: "No hidden charges, zero dealer markup fees, exact itemized invoices." },
              { title: "No Hidden Charges", desc: "Guaranteed price match & transparent fee breakdown on every car." },
              { title: "Instant Finance Support", desc: "Pre-approved loans starting from 4.29% APR in under 15 minutes." },
              { title: "Warranty Included", desc: "1 to 5 years extended Velocity Shield bumper-to-bumper protection." },
              { title: "Verified Cars", desc: "Complete digital vehicle history report and accident-free certificate." },
              { title: "24/7 Roadside Assist", desc: "GPS dispatched emergency service unit guaranteed under 30 mins." },
              { title: "Home Test Drive", desc: "White-glove doorstep vehicle delivery for private road testing." },
              { title: "Doorstep Delivery", desc: "Enclosed climate-controlled flatbed transport straight to your driveway." }
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-[#050B14] border border-[#00B8FF]/15 hover:border-[#00B8FF]/50 transition-all flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#00B8FF]/20 text-[#00B8FF] flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-heading">{item.title}</h3>
                  <p className="text-xs text-[#B8C2CC] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How It Works Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">SEAMLESS JOURNEY</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">How It Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {[
            { step: "01", title: "Browse Cars", desc: "Filter through 100+ hypercars & EVs" },
            { step: "02", title: "Compare Specs", desc: "Side-by-side telemetry check" },
            { step: "03", title: "Book Test Drive", desc: "Doorstep home delivery" },
            { step: "04", title: "Instant Finance", desc: "Tailored luxury monthly plans" },
            { step: "05", title: "Documentation", desc: "Paperless digital title transfer" },
            { step: "06", title: "VIP Delivery", desc: "Flatbed enclosed delivery" },
            { step: "07", title: "After Sales", desc: "Concierge maintenance" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-4 rounded-2xl border border-[#D9E3F0]/10 text-center relative group">
              <span className="text-xl font-bold font-mono text-[#00B8FF] block mb-2">{item.step}</span>
              <h3 className="text-xs font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors">{item.title}</h3>
              <p className="text-[10px] text-gray-400 mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Interactive EMI Calculator Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <EmiCalculatorWidget initialPrice={185000} />
      </section>

      {/* 9. Cyber Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">CARE & MAINTENANCE</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">Premium Cyber Services</h2>
          </div>
          <Link to="/services" className="text-xs font-bold text-[#00B8FF] hover:underline flex items-center gap-1 uppercase tracking-wider">
            Explore Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_LIST.slice(0, 8).map(srv => (
            <Link
              key={srv.id}
              to={`/services#${srv.id}`}
              className="glass-card p-6 rounded-2xl border border-[#D9E3F0]/10 hover:border-[#00B8FF]/40 group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#00B8FF]/20 text-[#00B8FF] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors">{srv.title}</h3>
                <p className="text-xs text-[#B8C2CC] mt-2 leading-relaxed">{srv.desc}</p>
              </div>
              <span className="text-xs font-bold text-[#00B8FF] mt-4 inline-flex items-center gap-1">
                Learn More <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. Customer Reviews & Awards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block">CLIENT RECOGNITION</span>
            <h2 className="text-3xl font-bold text-white font-heading">Global Automobile Excellence Awards</h2>
            <p className="text-xs text-[#B8C2CC] leading-relaxed">
              Voted #1 Futuristic Automobile Showroom & Luxury EV Retailer by International Auto Forum 2025.
            </p>
            <div className="p-4 rounded-2xl bg-[#0F1724] border border-[#00B8FF]/20 flex items-center gap-4">
              <Award className="w-10 h-10 text-[#00B8FF]" />
              <div>
                <span className="text-sm font-bold text-white block font-heading">Automotive Innovation Award</span>
                <span className="text-xs text-[#3CCBFF]">Best VIP Test Drive Platform</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVIEWS_LIST.map(rev => (
              <div key={rev.id} className="glass-card p-6 rounded-2xl border border-[#D9E3F0]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={rev.avatar} alt={rev.name} className="w-10 h-10 rounded-full object-cover border border-[#00B8FF]/40" />
                    <div>
                      <h4 className="text-sm font-bold text-white font-heading">{rev.name}</h4>
                      <p className="text-[10px] text-[#00B8FF]">{rev.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-[#00B8FF]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#00B8FF]" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#B8C2CC] italic leading-relaxed">"{rev.comment}"</p>
                <div className="text-[10px] text-gray-400 font-mono border-t border-white/5 pt-2">
                  Purchased: <span className="text-white font-bold">{rev.carPurchased}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. Latest Blogs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">INSIGHTS</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white font-heading">Latest Automotive Blogs</h2>
          </div>
          <Link to="/blogs" className="text-xs font-bold text-[#00B8FF] hover:underline flex items-center gap-1 uppercase tracking-wider">
            View All Blogs <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOGS_LIST.map(blog => (
            <Link
              key={blog.id}
              to={`/blogs/${blog.id}`}
              className="glass-card rounded-2xl overflow-hidden border border-[#D9E3F0]/10 hover:border-[#00B8FF]/40 group flex flex-col justify-between"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#050B14]">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[10px] text-[#00B8FF] font-mono mb-2">
                    <span>{blog.category}</span> • <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-[#B8C2CC] mt-2 line-clamp-2 leading-relaxed">
                    {blog.summary}
                  </p>
                </div>
                <span className="text-xs font-bold text-[#00B8FF] mt-4 flex items-center gap-1">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
