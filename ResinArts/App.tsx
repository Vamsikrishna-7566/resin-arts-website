
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProcessVideo } from './components/ProcessVideo';
import { Gallery } from './components/Gallery';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { GeminiChat } from './components/GeminiChat';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#C5A059] selection:text-black overflow-x-hidden">
      <div className="stars-overlay" />
      
      <Header scrolled={scrolled} />
      
      <main className="relative z-10">
        <Hero />
        <About />
        <ProcessVideo />
        <Gallery />
        <Features />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
      
      {/* Floating AI Consultant */}
      <GeminiChat />
    </div>
  );
};

export default App;
