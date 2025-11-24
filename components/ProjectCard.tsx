import React, { useState } from 'react';
import { Project } from '../types';
import { generateArtisticInsight } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (insight) return; // Already generated
    setLoading(true);
    const text = await generateArtisticInsight(project.category, project.title);
    setInsight(text);
    setLoading(false);
  };

  return (
    <div className="group relative overflow-hidden rounded-xl glass-panel transition-all duration-500 hover:border-neon-cyan hover:shadow-[0_0_30px_rgba(0,243,255,0.2)]">
      {/* Image Container */}
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
        
        {/* Floating Category Tag */}
        <div className="absolute top-4 left-4">
           <span className="px-3 py-1 text-xs font-mono uppercase tracking-widest border border-white/20 bg-black/50 backdrop-blur-md rounded-full text-neon-cyan">
             {project.category}
           </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative">
        <h3 className="text-2xl font-bold font-sans text-white mb-2 group-hover:text-neon-cyan transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {project.description}
        </p>

        {/* AI Insight Section */}
        <div className="min-h-[60px] border-t border-white/10 pt-4">
            {!insight && !loading && (
                <button 
                    onClick={handleAnalyze}
                    className="flex items-center gap-2 text-xs font-mono text-neon-purple hover:text-white transition-colors uppercase tracking-wider"
                >
                    <Sparkles size={14} />
                    Neural Analysis
                </button>
            )}
            
            {loading && (
                <div className="flex items-center gap-2 text-xs font-mono text-neon-cyan animate-pulse">
                    <Loader2 size={14} className="animate-spin" />
                    Decryption in progress...
                </div>
            )}

            {insight && (
                <div className="relative">
                    <p className="text-xs font-mono text-matrix-green typing-effect leading-tight">
                        <span className="mr-2 opacity-50">{'>'}</span>
                        {insight}
                    </p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
