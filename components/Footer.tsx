import React from 'react';
import { ChefHatIcon } from './Icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-950 text-white py-12 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center space-x-2">
          <ChefHatIcon className="w-8 h-8 text-gold-500" />
          <span className="text-2xl font-serif font-bold">Rustic Eatery Cafe</span>
        </div>
        
        <div className="text-gray-400 text-sm flex gap-6">
          <a href="#" className="hover:text-gold-500 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Facebook</a>
          <a href="#" className="hover:text-gold-500 transition-colors">Twitter</a>
        </div>

        <div className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Rustic Eatery Cafe. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
