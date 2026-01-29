
import React from 'react';
import { STATS } from '../constants';

export const Stats: React.FC = () => {
  return (
    <section className="py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => (
            <div 
              key={idx} 
              className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-all group"
            >
              <div className="p-3 rounded-2xl bg-white/5 mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <h2 className="text-3xl font-black mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-500 transition-all">
                {stat.value}
              </h2>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
