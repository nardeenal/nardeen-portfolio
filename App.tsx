import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import StarField from './components/StarField';
import ProjectCard from './components/ProjectCard';
import { PROJECTS, BIO } from './constants';
import { Category } from './types';
import { Terminal, Mail, Github, Twitter } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  // Group projects for rendering
  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const categories = ['All', ...Object.values(Category)];

  return (
    <div className="min-h-screen font-sans selection:bg-neon-cyan selection:text-black">
      <StarField />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold font-mono tracking-tighter flex items-center gap-2">
            <Terminal size={20} className="text-neon-purple" />
            {BIO.name}
        </div>
        <div className="hidden md:flex gap-6 text-sm font-mono text-gray-400">
            <a href="#about" className="hover:text-neon-cyan transition-colors">IDENTITY</a>
            <a href="#work" className="hover:text-neon-cyan transition-colors">ARCHIVE</a>
            <a href="#contact" className="hover:text-neon-cyan transition-colors">SIGNAL</a>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        <About />

        {/* Portfolio Section */}
        <section id="work" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
           <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
              <div>
                <h2 className="text-3xl font-bold font-mono text-white mb-2">
                    <span className="text-neon-purple mr-2">02.</span>
                    VISUAL_ARCHIVE
                </h2>
                <p className="text-gray-400">Selected works across reality and digital realms.</p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat as Category | 'All')}
                        className={`px-4 py-2 text-xs font-mono uppercase tracking-wider border transition-all duration-300 ${
                            activeCategory === cat 
                            ? 'bg-neon-cyan text-black border-neon-cyan font-bold shadow-[0_0_15px_rgba(0,243,255,0.4)]' 
                            : 'bg-transparent text-gray-400 border-white/10 hover:border-white/40'
                        }`}
                      >
                          {cat}
                      </button>
                  ))}
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
              ))}
           </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 px-6 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/10 to-transparent pointer-events-none"></div>
            
            <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">INITIATE CONNECTION</h2>
                <p className="text-gray-400 mb-8">
                    Open for collaborations, commissions, and inter-dimensional art projects.
                </p>
                <a 
                  href="mailto:hello@example.com" 
                  className="inline-block px-8 py-4 bg-transparent border border-neon-cyan text-neon-cyan font-mono hover:bg-neon-cyan hover:text-black transition-all duration-300 tracking-widest shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                >
                    SEND_TRANSMISSION
                </a>

                <div className="flex justify-center gap-6 mt-12">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                        <Github size={24} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                        <Twitter size={24} />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                        <Mail size={24} />
                    </a>
                </div>
            </div>
        </section>

        <footer className="py-8 text-center text-xs font-mono text-gray-600 border-t border-white/5">
            <p>© {new Date().getFullYear()} {BIO.name} // ALL RIGHTS RESERVED // SYSTEM V.1.0</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
