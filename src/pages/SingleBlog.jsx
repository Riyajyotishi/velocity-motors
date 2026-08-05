import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User, Share2 } from 'lucide-react';
import { BLOGS_LIST } from '../data/cars';

export default function SingleBlog() {
  const { blogId } = useParams();
  const blog = BLOGS_LIST.find(b => b.id === blogId) || BLOGS_LIST[0];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      <Link to="/blogs" className="inline-flex items-center gap-2 text-xs text-[#00B8FF] hover:underline font-mono">
        <ArrowLeft className="w-4 h-4" /> Back to Journal
      </Link>

      <div className="space-y-4">
        <span className="px-3 py-1 rounded-full bg-[#00B8FF]/20 text-[#00B8FF] text-xs font-mono font-bold uppercase tracking-wider border border-[#00B8FF]/40 inline-block">
          {blog.category}
        </span>

        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading leading-tight">{blog.title}</h1>
        
        <div className="flex items-center gap-4 text-xs font-mono text-gray-400 border-y border-white/10 py-3">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </div>

      <div className="aspect-[16/9] rounded-3xl overflow-hidden glass-panel border border-[#00B8FF]/30">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
      </div>

      <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-[#00B8FF]/20 text-sm text-[#B8C2CC] leading-relaxed space-y-6">
        <p className="text-base text-white font-medium italic">{blog.summary}</p>
        <p>{blog.content}</p>
        <p>
          At Velocity Motors, our telemetry researchers collaborate directly with motorsport aerodynamicists to bring these track-proven breakthroughs directly to street-legal zero-emission luxury vehicles.
        </p>
      </div>

    </div>
  );
}
