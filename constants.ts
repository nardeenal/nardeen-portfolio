import { Category, Project } from './types';

export const BIO = {
  name: "ALEX A.",
  title: "MULTIDISCIPLINARY ARTIST",
  shortDescription: "Breaking the matrix between film, AI, and design.",
  fullDescription: "I am a creative professional blending film, AI, and design to craft visually cohesive and emotionally intelligent narratives. Experienced in concept development, art direction, storytelling, and digital content leadership. Skilled in transforming abstract ideas into cinematic visual systems that elevate brand identity and audience engagement. I'm an artist and I do character design, visual art, F&B, and have worked in entertainment and music."
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Neon Ronin',
    category: Category.CHARACTER,
    imageUrl: 'https://picsum.photos/800/800?random=1',
    description: 'Cyberpunk-inspired character concepts for an upcoming graphic novel.',
  },
  {
    id: '2',
    title: 'Ethereal Void',
    category: Category.VISUAL_ART,
    imageUrl: 'https://picsum.photos/800/600?random=2',
    description: 'Abstract digital landscapes exploring the concept of digital infinity.',
  },
  {
    id: '3',
    title: 'Midnight Ramen',
    category: Category.FB,
    imageUrl: 'https://picsum.photos/800/600?random=3',
    description: 'Brand identity and interior concept for a futuristic noodle bar.',
  },
  {
    id: '4',
    title: 'Sonic Waves',
    category: Category.ENTERTAINMENT,
    imageUrl: 'https://picsum.photos/800/800?random=4',
    description: 'Album art and visualizer for an electronic music producer.',
  },
  {
    id: '5',
    title: 'Mecha Soul',
    category: Category.CHARACTER,
    imageUrl: 'https://picsum.photos/800/800?random=5',
    description: '3D sculpts of sentient machines finding their humanity.',
  },
  {
    id: '6',
    title: 'The Glitch',
    category: Category.VISUAL_ART,
    imageUrl: 'https://picsum.photos/800/600?random=6',
    description: 'Mixed media installation combining projection mapping and sculpture.',
  },
];
