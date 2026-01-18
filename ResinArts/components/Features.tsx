
import React from 'react';
import { PenTool, Diamond, Box } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      icon: <PenTool className="w-10 h-10 mb-6 text-[#C5A059]" />,
      title: 'Handcrafted Perfection',
      description: 'Each table is meticulously and sculpted and hand-finished by master artisans with over 20 years of experience.'
    },
    {
      icon: <Diamond className="w-10 h-10 mb-6 text-[#C5A059]" />,
      title: 'Exquisite Materials',
      description: 'We use only the highest quality resin and carefully selected live edge wood from sustainable forests.'
    },
    {
      icon: <Box className="w-10 h-10 mb-6 text-[#C5A059]" />,
      title: 'Bespoke Designs',
      description: 'Customized pieces catering precisely to your vision. Every color, texture, and size is tailorable to your space.'
    }
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-cinzel text-4xl mb-6">Why Choose Resin Arts</h2>
          <p className="font-playfair italic text-gray-400">Each table is made by skilled artisans for every design.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <div className="relative">
                <div className="absolute -inset-4 blur-2xl bg-[#C5A059]/10 rounded-full" />
                {f.icon}
              </div>
              <h3 className="font-cinzel text-xl mb-4 tracking-widest">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
