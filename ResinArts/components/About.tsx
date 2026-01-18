
import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="font-cinzel tracking-[0.4em] text-[#C5A059] uppercase text-xs mb-4">Welcome to Resin Arts</h4>
          <h2 className="font-cinzel text-4xl md:text-5xl mb-8">Crafting Artful Masterpieces</h2>
          <p className="text-gray-400 leading-relaxed font-light text-lg">
            At Resin Arts, we create luxurious epoxy resin tables that blend the beauty of art and nature. 
            Each piece is a unique masterpiece, meticulously handcrafted with the finest materials, 
            capturing the essence of nature in stunning, crystal clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-lg mb-6 gold-border gold-hover transition-all duration-500">
              <img 
                src="../ResinTableImages/AbstractTable.webp"
                alt="Beach Elegance Process" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="font-cinzel text-2xl text-center text-[#C5A059] tracking-widest">Beach Elegance</h3>
          </div>
          <div className="group">
            <div className="aspect-[4/3] overflow-hidden rounded-lg mb-6 gold-border gold-hover transition-all duration-500">
              <img 
                src="../ResinTableImages/LongResinTable.webp" 
                alt="Aquatic Serenity Process" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h3 className="font-cinzel text-2xl text-center text-[#C5A059] tracking-widest">Aquatic Serenity</h3>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-3 border border-[#C5A059] font-cinzel tracking-[0.3em] text-sm text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300">
            DISCOVER MORE
          </button>
        </div>
      </div>
    </section>
  );
};
