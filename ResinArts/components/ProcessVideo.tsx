
import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';


export const ProcessVideo: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="py-24 bg-[#050505] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 max-w-7xl mx-auto">
          {/* Text Content */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h4 className="font-cinzel tracking-[0.4em] text-[#C5A059] uppercase text-xs mb-4">The Artisanship</h4>
            <h2 className="font-cinzel text-4xl md:text-5xl mb-8 leading-tight">Born from Fire & Earth</h2>
            <p className="text-gray-400 font-light leading-relaxed mb-8 text-lg">
              Every Resin Arts table begins its journey as a raw slab of salvaged live-edge timber. 
              Witness the transformation through 120 hours of hand-sanding, precision pouring, and 
              our proprietary polishing process that achieves a depth of clarity found nowhere else.
            </p>
            
            <div className="grid grid-cols-2 gap-10 border-t border-[#C5A059]/20 pt-10">
              <div className="space-y-2">
                <span className="block font-cinzel text-[#C5A059] text-3xl">72+</span>
                <span className="block text-[10px] tracking-[0.3em] uppercase text-gray-500 font-bold">Curing Hours</span>
              </div>
              <div className="space-y-2">
                <span className="block font-cinzel text-[#C5A059] text-3xl">Handmade</span>
                <span className="block text-[10px] tracking-[0.3em] uppercase text-gray-500 font-bold">Single Artisan Build</span>
              </div>
            </div>

            <div className="mt-12">
              <p className="font-playfair italic text-gray-300 text-lg border-l-2 border-[#C5A059] pl-6 py-2">
                "Our mission is to freeze a moment of natural chaos in a capsule of perfect stillness."
              </p>
            </div>
          </div>
          
          {/* Video Container */}
          <div className="lg:w-1/2 w-full order-1 lg:order-2 relative group">
            {/* Aesthetic Borders */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#C5A059]/30 rounded-tl-3xl pointer-events-none transition-all group-hover:scale-110 group-hover:border-[#C5A059]/60" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#C5A059]/30 rounded-br-3xl pointer-events-none transition-all group-hover:scale-110 group-hover:border-[#C5A059]/60" />
            
            <div className="relative overflow-hidden rounded-2xl gold-border aspect-[4/5] md:aspect-video shadow-[0_0_50px_rgba(0,0,0,0.8)]">
              <video 
                ref={videoRef}
                className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700"
                src="../ResinTableImages/IMG_0807.MOV"
                autoPlay
                muted
                loop
                playsInline
              />
              
              {/* Gradient Overlay for luxury feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Controls */}
              <div className="absolute bottom-6 right-6 flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <button 
                  onClick={toggleMute}
                  className="p-3 bg-white/10 backdrop-blur-md text-[#C5A059] rounded-full hover:bg-[#C5A059] hover:text-black border border-[#C5A059]/20 transition-all"
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
                <button 
                  onClick={togglePlay}
                  className="p-3 bg-white/10 backdrop-blur-md text-[#C5A059] rounded-full hover:bg-[#C5A059] hover:text-black border border-[#C5A059]/20 transition-all"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                </button>
              </div>

              {/* Video Badge */}
              <div className="absolute top-6 left-6">
                <div className="bg-[#C5A059] text-black px-4 py-1 rounded-full font-cinzel text-[10px] tracking-[0.2em] font-bold">
                  THE PROCESS
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
