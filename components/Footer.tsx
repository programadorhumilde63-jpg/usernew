
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0C1B33] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <h3 className="text-2xl serif font-bold mb-6 italic">Aura Culinary</h3>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
            Experience the fusion of modern flavors and timeless elegance in every bite.
          </p>
        </div>
        
        <div className="space-y-2">
          <h4 className="text-xs font-bold tracking-[0.2em] mb-4 uppercase">Location & Contact</h4>
          <p className="text-gray-400 text-sm">{RESTAURANT_INFO.address}</p>
          <p className="text-gray-400 text-sm">{RESTAURANT_INFO.phone}</p>
          <p className="text-gray-400 text-sm">{RESTAURANT_INFO.email}</p>
        </div>

        <div className="space-y-4">
          <h4 className="text-xs font-bold tracking-[0.2em] mb-4 uppercase">Social</h4>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="hover:text-[#C5A059] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#C5A059] transition-colors">Facebook</a>
            <a href="#" className="hover:text-[#C5A059] transition-colors">Twitter</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center">
        <p className="text-xs text-gray-500 tracking-widest uppercase">
          © {new Date().getFullYear()} Aura Culinary. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
