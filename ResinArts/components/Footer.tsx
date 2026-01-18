
import React from 'react';
import { Box, Facebook, Instagram, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030303] py-20 border-t border-[#C5A059]/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer mb-8 md:mb-0">
            <div className="p-1 border border-[#C5A059]">
              <Box className="w-5 h-5 text-[#C5A059]" />
            </div>
            <span className="font-cinzel text-lg tracking-[0.2em] font-bold text-[#C5A059]">RESIN ARTS</span>
          </div>

          {/* Links */}
          <div className="flex space-x-8 mb-8 md:mb-0">
            <a href="#" className="font-montserrat text-[10px] tracking-[0.3em] text-gray-500 hover:text-[#C5A059]">HOME</a>
            <a href="#about" className="font-montserrat text-[10px] tracking-[0.3em] text-gray-500 hover:text-[#C5A059]">ABOUT US</a>
            <a href="#gallery" className="font-montserrat text-[10px] tracking-[0.3em] text-gray-500 hover:text-[#C5A059]">GALLERY</a>
          </div>

          {/* Socials */}
          <div className="flex space-x-6 text-[#C5A059]/60">
            <Facebook className="w-4 h-4 cursor-pointer hover:text-[#C5A059]" />
            <Instagram className="w-4 h-4 cursor-pointer hover:text-[#C5A059]" />
            <Twitter className="w-4 h-4 cursor-pointer hover:text-[#C5A059]" />
            <Mail className="w-4 h-4 cursor-pointer hover:text-[#C5A059]" />
          </div>
        </div>

        <div className="pt-8 border-t border-[#C5A059]/5 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-[0.1em] text-gray-600 font-montserrat uppercase">
          <p>© 2024 Resin Arts. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Crafting excellence since 2018</p>
        </div>
      </div>
    </footer>
  );
};
