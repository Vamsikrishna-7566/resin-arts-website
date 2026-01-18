
import React from 'react';
import { Box, Menu, X } from 'lucide-react';

interface HeaderProps {
  scrolled: boolean;
}

export const Header: React.FC<HeaderProps> = ({ scrolled }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'GALLERY', href: '#gallery' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#050505]/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2 group cursor-pointer">
          <div className="p-1 border border-[#C5A059] group-hover:bg-[#C5A059]/10 transition-colors">
            <Box className="w-6 h-6 text-[#C5A059]" />
          </div>
          <span className="font-cinzel text-xl tracking-[0.2em] font-bold text-[#C5A059]">RESIN ARTS</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-montserrat text-xs tracking-widest text-gray-400 hover:text-[#C5A059] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="text-[#C5A059]">
            <span className="text-xl tracking-widest">...</span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#C5A059]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#050505] border-t border-[#C5A059]/20 p-6 absolute top-full left-0 w-full">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-montserrat text-sm tracking-widest text-gray-400 hover:text-[#C5A059]"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
