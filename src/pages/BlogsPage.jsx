import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOGS_LIST } from '../data/cars';

export default function BlogsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-[#00B8FF]/30 text-center max-w-4xl mx-auto">
        <span className="text-xs font-mono text-[#00B8FF] uppercase tracking-widest block mb-1">AUTOMOTIVE JOURNAL</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Velocity Engineering & Tech Insights
        </h1>
        <p className="text-xs text-[#B8C2CC] mt-3 max-w-xl mx-auto">
          Deep dives into solid-state batteries, active aerodynamic ground effect, autonomous level 3 telemetry, and hyper-electric motors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOGS_LIST.map(blog => (
          <Link
            key={blog.id}
            to={`/blogs/${blog.id}`}
            className="glass-card rounded-3xl overflow-hidden border border-[#D9E3F0]/10 hover:border-[#00B8FF]/50 group flex flex-col justify-between"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#050B14]">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-[10px] text-[#00B8FF] font-mono mb-2">
                  <span>{blog.category}</span>
                  <span>{blog.readTime}</span>
                </div>

                <h3 className="text-lg font-bold text-white font-heading group-hover:text-[#00B8FF] transition-colors leading-snug">
                  {blog.title}
                </h3>
                <p className="text-xs text-[#B8C2CC] mt-2 line-clamp-3 leading-relaxed">
                  {blog.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-[#00B8FF]">
                <span>Read Full Journal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  );
}
