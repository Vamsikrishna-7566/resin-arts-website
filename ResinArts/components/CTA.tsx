
import React from 'react';

export const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background with glow effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#C5A059]/10 via-transparent to-transparent opacity-50" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto border-t border-b border-[#C5A059]/30 py-16">
          <h2 className="font-cinzel text-4xl md:text-6xl mb-8 tracking-widest">Experience the Art of Luxury</h2>
          <p className="font-playfair italic text-xl md:text-2xl text-gray-300 mb-12">
            Transform your space with the timeless beauty of our epoxy resin tables.
          </p>
          <button className="px-12 py-4 border border-[#C5A059] font-cinzel tracking-[0.4em] text-sm text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-500 uppercase">
            CONTACT US
          </button>
        </div>
      </div>
    </section>
  );
};
