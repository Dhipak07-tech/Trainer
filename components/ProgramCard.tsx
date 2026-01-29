
import React from 'react';
import { Program } from '../types';
import { Clock, TrendingUp, Plus } from 'lucide-react';

interface Props {
  program: Program;
}

export const ProgramCard: React.FC<Props> = ({ program }) => {
  return (
    <div className="group relative glass-card rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-cyan-500/50">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img 
          src={program.image} 
          alt={program.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 flex gap-2">
           <span className={`text-[10px] font-bold px-2 py-1 rounded bg-black/60 backdrop-blur-md uppercase tracking-widest border border-white/10 ${program.intensity === 'High' ? 'text-red-400' : 'text-green-400'}`}>
            {program.intensity} INTENSITY
          </span>
        </div>
      </div>
      
      <div className="p-8">
        <h3 className="text-2xl font-black mb-3">{program.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {program.description}
        </p>
        
        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Clock size={14} className="text-cyan-400" />
              {program.duration}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <TrendingUp size={14} className="text-purple-400" />
              Beginner Friendly
            </div>
          </div>
          
          <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
