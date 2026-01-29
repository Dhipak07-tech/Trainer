
import React from 'react';
import { Sparkles } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-12 lg:p-20 rounded-[3rem] overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900 via-blue-900 to-slate-950 opacity-90" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          
          <div className="relative text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md mb-8">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-sm font-bold">Limited Time Offer</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
              Ready to Join Our <br />
              Fitness Community?
            </h2>
            
            <p className="text-lg text-gray-300 mb-10">
              Sign up today and get your first week completely free. <br className="hidden md:block" />
              Unlock access to all premium features and elite coaching.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-10 py-5 bg-white text-black font-black rounded-2xl shadow-2xl hover:bg-cyan-400 transition-colors">
                Become a Member
              </button>
              <button className="px-10 py-5 glass-card border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-all">
                View Pricing Plans
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
