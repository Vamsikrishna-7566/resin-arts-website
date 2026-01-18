
import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';


const CATEGORIES = ['ALL', 'BEACH ELEGANCE', 'AQUATIC SERENITY', 'ABSTRACT COSMOS'];

const ITEMS = [
  { id: 1, title: 'Pacific Shore', category: 'BEACH ELEGANCE', url: '../ResinTableImages/ModernFishesTable.webp' },
  { id: 2, title: 'Amazon Deep', category: 'AQUATIC SERENITY', url: '../ResinTableImages/RoundTable.jpg' },
  { id: 3, title: 'Golden Nebula', category: 'ABSTRACT COSMOS', url: '../ResinTableImages/AbstractTable.webp' },
  { id: 4, title: 'Frozen Tide', category: 'BEACH ELEGANCE', url: '../ResinTableImages/LongResinTable.webp' },
];

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedImage, setSelectedImage] = useState<typeof ITEMS[0] | null>(null);

  const filteredItems = activeCategory === 'ALL' 
    ? ITEMS 
    : ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-[#080808]/50 backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-5xl mb-4">Gallery</h2>
          <p className="font-playfair italic text-[#C5A059]">Discover Our Exquisite Creations</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-cinzel text-xs tracking-[0.3em] pb-2 transition-all duration-300 border-b ${
                activeCategory === cat ? 'border-[#C5A059] text-[#C5A059]' : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {filteredItems.map(item => (
            <div 
              key={item.id} 
              className="group relative overflow-hidden rounded-lg gold-border p-3 transition-all duration-500 hover:border-[#C5A059] cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="aspect-[16/9] overflow-hidden rounded-md mb-6 relative">
                <img 
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <Maximize2 className="text-[#C5A059] w-8 h-8" />
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-cinzel text-2xl mb-1 tracking-widest">{item.title}</h3>
                <p className="font-playfair italic text-[#C5A059] text-sm opacity-80">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 animate-fadeIn">
            <button 
              className="absolute top-6 right-6 text-white hover:text-[#C5A059] transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl w-full">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title} 
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl gold-border"
              />
              <div className="mt-8 text-center">
                <h3 className="font-cinzel text-3xl mb-2 tracking-[0.2em]">{selectedImage.title}</h3>
                <p className="font-playfair italic text-[#C5A059] tracking-widest uppercase">{selectedImage.category}</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-20 text-center max-w-2xl mx-auto">
          <p className="text-gray-400 font-light mb-8 leading-relaxed">
            Explore our collection of meticulously handcrafted epoxy resin tables, each a testament to luxury, artistry, and the beauty of nature captured in resin.
          </p>
          <button className="px-10 py-3 border border-[#C5A059] font-cinzel tracking-[0.3em] text-sm text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300">
            VIEW MORE
          </button>
        </div>
      </div>
    </section>
  );
};
