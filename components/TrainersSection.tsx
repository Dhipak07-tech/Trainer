
import React from 'react';
import { TRAINERS } from '../constants';
import { Award, Star } from 'lucide-react';

export const TrainersSection: React.FC = () => {
  return (
    <section id="trainers" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-orange-400 font-bold uppercase tracking-widest text-sm">Elite Staff</span>
          <h2 className="text-4xl lg:text-5xl font-black mt-4">Top Coaches & Mentors</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {TRAINERS.map((trainer) => (
            <div key={trainer.id} className="group glass-card rounded-[3rem] p-10 flex flex-col items-center transition-all duration-500 hover:border-purple-500/50">
              <div className="relative mb-8">
                <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
                <img 
                  src={trainer.image} 
                  className="w-40 h-40 rounded-full object-cover relative z-10 border-4 border-slate-900 group-hover:scale-105 transition-transform" 
                  alt={trainer.name} 
                />
                <div className="absolute -bottom-2 right-2 z-20 bg-orange-500 text-black p-2 rounded-xl shadow-lg">
                   <Star size={16} fill="black" />
                </div>
              </div>
              
              <h3 className="text-2xl font-black mb-1">{trainer.name}</h3>
              <p className="text-cyan-400 font-bold mb-4 uppercase tracking-tighter">{trainer.role}</p>
              
              <div className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/5 text-xs text-gray-400">
                <Award size={14} className="text-purple-400" />
                {trainer.experience} Experience
              </div>

              <div className="w-full space-y-3">
                {trainer.certs.map((cert, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5 text-xs font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                    {cert}
                  </div>
                ))}
              </div>

              <button className="mt-8 w-full py-4 rounded-2xl border border-white/10 font-bold hover:bg-white hover:text-black transition-all uppercase tracking-widest text-xs">
                Book Session
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
