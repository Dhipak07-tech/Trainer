
import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { ProgramCard } from './components/ProgramCard';
import { Categories } from './components/Categories';
import { TrainersSection } from './components/TrainersSection';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { PROGRAMS } from './constants';
import { ChevronRight } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-cyan-500 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        <Stats />
        
        {/* Popular Programs Section */}
        <section id="programs" className="py-24 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
              <div>
                <span className="text-green-400 font-bold uppercase tracking-widest text-sm">Most Popular</span>
                <h2 className="text-4xl lg:text-5xl font-black mt-2">Training Programs</h2>
              </div>
              <button className="flex items-center gap-2 px-6 py-3 glass-card rounded-2xl text-sm font-bold hover:bg-white/10 transition-all">
                View All Programs <ChevronRight size={18} />
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROGRAMS.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          </div>
        </section>

        <Categories />
        
        <TrainersSection />
        
        <CTA />
      </main>

      <Footer />
    </div>
  );
};

export default App;
