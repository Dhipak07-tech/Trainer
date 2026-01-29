
import React from 'react';
import { Menu, X, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/70 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-green-500 bg-clip-text text-transparent">
              NEO<span className="text-white">FIT</span>
            </span>
          </div>

          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8">
              {['Programs', 'Membership', 'Trainers', 'About', 'Support'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-white transition-colors px-3 py-2 text-sm font-medium"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-full glass-card border-cyan-500/30 hover:bg-white/10 transition-all font-semibold text-sm">
              <User size={18} className="text-cyan-400" />
              Member Login
            </button>
            <button className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-bold text-sm shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:scale-105 transition-transform">
              Join Club
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-white/10 px-4 py-6 space-y-4">
          {['Programs', 'Membership', 'Trainers', 'About', 'Support'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-gray-400 hover:text-white transition-colors text-lg font-medium"
            >
              {item}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button className="w-full py-3 glass-card rounded-xl text-white font-bold">Login</button>
            <button className="w-full py-3 bg-cyan-500 rounded-xl text-black font-bold">Join Now</button>
          </div>
        </div>
      )}
    </nav>
  );
};
