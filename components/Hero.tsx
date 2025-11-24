import React from 'react';
import { BIO } from '../constants';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#050505_100%)]"></div>
      </div>
      
      <div className="z-10 relative">
        <h2 className="text-neon-cyan font-mono tracking-[0.5em] text-sm md:text-base mb-6 animate-pulse-slow">
          SYSTEM_READY // {BIO.name}
        </h2>
        
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 animate-float drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          BREAK THE <br />
          <span className="text-stroke-white text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">MATRIX</span>
        </h1>

        <p className="max-w-2xl mx-auto text-gray-400 md:text-xl leading-relaxed glass-panel p-6 rounded-lg border-l-4 border-neon-cyan">
          {BIO.shortDescription}
        </p>
      </div>

      <div className="absolute bottom-10 animate-bounce">
        <ChevronDown className="text-white opacity-50" size={32} />
      </div>
    </section>
  );
};

export default Hero;
