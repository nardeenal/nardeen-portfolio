import React from 'react';
import { BIO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            
          {/* Glitchy Avatar Placeholder */}
          <div className="w-64 h-64 shrink-0 relative">
             <div className="absolute inset-0 bg-neon-cyan rounded-full blur-2xl opacity-20 animate-pulse-slow"></div>
             <img 
               src="https://picsum.photos/400/400?grayscale" 
               alt="Artist Avatar"
               className="relative w-full h-full object-cover rounded-full border-2 border-white/20 grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute -inset-1 rounded-full border border-neon-purple/50 scale-105 animate-spin-slow" style={{ animationDuration: '10s' }}></div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-mono text-white">
              <span className="text-neon-cyan mr-2">01.</span>
              IDENTITY_CORE
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {BIO.fullDescription}
            </p>
            
            <div className="flex flex-wrap gap-3">
               {['Film', 'AI Architecture', 'Design Systems', 'Storytelling'].map((skill) => (
                 <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded text-sm font-mono text-neon-cyan hover:bg-neon-cyan/10 transition-colors cursor-crosshair">
                   {skill}
                 </span>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
