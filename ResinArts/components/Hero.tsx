
import React from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background with parallax-like effect is added */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1629197520635-16368adb3288?auto=format&fit=crop&q=80&w=2000")',
            filter: 'brightness(0.3) saturate(1.2)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center md:text-left max-w-6xl">
        <div className="max-w-3xl animate-fadeIn">
          <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            Luxury <br />
            <span className="italic font-playfair font-normal">Epoxy Resin</span> <br />
            Tables
          </h1>
          
          <p className="font-playfair italic text-lg md:text-xl text-gray-300 mb-2 border-l-2 border-[#C5A059] pl-4">
            Handcrafted with meticulous detail and artistic elegance
          </p>
          
          <p className="font-cinzel tracking-[0.3em] text-[#C5A059] uppercase text-sm mt-8 opacity-80">
            Where Art Meets Nature
          </p>

          <div className="mt-12 flex flex-wrap gap-6 justify-center md:justify-start">
            <a href="#gallery" className="px-8 py-3 bg-[#C5A059] text-black font-cinzel tracking-widest text-xs font-bold hover:bg-[#D5B069] transition-all">
              VIEW COLLECTION
            </a>
            <a href="#about" className="px-8 py-3 border border-[#C5A059] text-[#C5A059] font-cinzel tracking-widest text-xs hover:bg-[#C5A059]/10 transition-all">
              OUR STORY
            </a>
          </div>
        </div>

        {/* Small floating display image as seen in mockup */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block w-[45%] h-[60%] border-[1px] border-[#C5A059]/30 rounded-lg overflow-hidden p-2 backdrop-blur-sm bg-white/5 animate-float">
          <img 
            src="/ResinTableImages/MainPageTableImage.jpg" 
            alt="Main Piece"
            className="w-full h-full object-cover rounded shadow-2xl"
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 animate-bounce">
        <span className="font-cinzel text-[10px] tracking-[0.4em] mb-2 uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 text-[#C5A059]" />
      </div>
    </section>
  );
};
