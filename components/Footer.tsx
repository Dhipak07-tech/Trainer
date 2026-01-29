
import React from 'react';
import { Instagram, Twitter, Youtube, Facebook, MapPin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-green-500 bg-clip-text text-transparent">
              NEO<span className="text-white">FIT</span>
            </span>
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed">
              We are defining the future of physical and mental optimization through cutting-edge technology and elite athletic expertise.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl glass-card flex items-center justify-center hover:bg-cyan-500 hover:text-black transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              {['Popular Programs', 'Membership Plans', 'Find a Trainer', 'About Us', 'Success Stories'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Support</h4>
            <ul className="space-y-4">
              {['Help Center', 'Safety Rules', 'Terms of Service', 'Privacy Policy', 'Contact Support'].map(link => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-500">
                <MapPin size={20} className="text-cyan-500 shrink-0" />
                <span>2048 Neon Boulevard, Silicon Valley, CA 94025</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Mail size={20} className="text-cyan-500 shrink-0" />
                <span>hello@neo-fit.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Phone size={20} className="text-cyan-500 shrink-0" />
                <span>+1 (800) NEO-FIT-X</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-xs">
            © 2024 NEO-FIT INC. ALL RIGHTS RESERVED. DESIGNED FOR THE FUTURE.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-gray-600 hover:text-white">Security</a>
            <a href="#" className="text-xs text-gray-600 hover:text-white">Cookies</a>
            <a href="#" className="text-xs text-gray-600 hover:text-white">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
