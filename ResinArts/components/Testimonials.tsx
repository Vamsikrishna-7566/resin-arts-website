
import React from 'react';
import { Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Eleanor Sterling",
      role: "Interior Designer",
      quote: "The craftsmanship is unparalleled. Each table from Resin Arts isn't just furniture; it's a conversation piece that anchors the entire room."
    },
    {
      name: "Marcus Thorne",
      role: "Private Collector",
      quote: "I commissioned a custom piece for my mountain retreat. The way they captured the river flow within the walnut is pure magic."
    },
    {
      name: "Isabella Rossi",
      role: "Homeowner",
      quote: "Service as premium as the product. They guided me through every step, from wood selection to the final polish."
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-4xl mb-4 tracking-widest">Patron Stories</h2>
          <div className="w-24 h-px bg-[#C5A059] mx-auto opacity-40"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {reviews.map((r, i) => (
            <div key={i} className="bg-[#111] p-8 gold-border hover:border-[#C5A059] transition-all duration-500 relative group">
              <Quote className="absolute top-4 right-4 w-10 h-10 text-[#C5A059]/10 group-hover:text-[#C5A059]/30 transition-colors" />
              <p className="font-playfair italic text-gray-400 mb-8 leading-relaxed text-lg relative z-10">
                "{r.quote}"
              </p>
              <div>
                <h4 className="font-cinzel text-[#C5A059] tracking-widest text-sm mb-1">{r.name}</h4>
                <p className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-montserrat">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
