
import React from 'react';
import { CATEGORIES } from '../constants';

export const Categories: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-cyan-400 font-bold uppercase tracking-widest text-sm">Target Your Goals</span>
            <h2 className="text-4xl font-black mt-2">Explore Categories</h2>
          </div>
          <p className="text-gray-400 max-w-md">
            Our multi-disciplinary approach ensures you find the perfect path to your ideal physique and mental state.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.id} 
              className="glass-card p-8 rounded-3xl flex flex-col items-center text-center cursor-pointer hover:bg-white/5 group transition-all"
            >
              <div className={`p-4 rounded-2xl bg-white/5 mb-6 ${cat.color} group-hover:scale-110 transition-transform border border-white/5`}>
                {React.cloneElement(cat.icon as React.ReactElement, { size: 32 })}
              </div>
              <h4 className="font-bold text-lg mb-2">{cat.name}</h4>
              <p className="text-xs text-gray-500 uppercase tracking-widest">View Details</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
