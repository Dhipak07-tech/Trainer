
import React from 'react';
import { PlayCircle, ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-cyan-500/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-purple-600/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 mb-6 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              Next-Gen Fitness Experience
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">Body.</span> <br />
              Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-500">Mind.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              Experience the pinnacle of physical evolution at Neo-Fit. Advanced technology meets elite coaching for the ultimate high-performance lifestyle.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-cyan-400 transition-colors flex items-center gap-2 group">
                Join Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 glass-card rounded-2xl font-bold flex items-center gap-2 hover:border-white/20 transition-all">
                <PlayCircle size={22} className="text-orange-400" />
                Watch Workout Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-4 p-4 rounded-2xl glass-card w-fit border-white/5">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="user" />
                ))}
              </div>
              <p className="text-sm text-gray-400">
                <span className="text-white font-bold">4.9/5</span> from 10,000+ members
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10" />
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass-card rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-auto h-[500px] lg:h-[600px]">
                <img 
                  src="https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&q=80&w=900" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  alt="Male athlete lifting weights"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 glass-card rounded-2xl border-white/10 z-20">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">Featured Program</span>
                    <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">NEW</span>
                  </div>
                  <h3 className="text-xl font-bold">Cyber-Athletics 2.0</h3>
                  <div className="flex items-center gap-4 mt-4">
                    <div className="text-sm">
                      <p className="text-gray-400">Duration</p>
                      <p className="font-semibold">12 Weeks</p>
                    </div>
                    <div className="w-px h-8 bg-white/10" />
                    <div className="text-sm">
                      <p className="text-gray-400">Level</p>
                      <p className="font-semibold text-orange-400">Elite</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
