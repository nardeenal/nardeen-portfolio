export enum Category {
  CHARACTER = 'Character Design',
  VISUAL_ART = 'Visual Art',
  FB = 'F&B',
  ENTERTAINMENT = 'Entertainment & Music'
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  imageUrl: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AIResponse {
  text: string;
  isError: boolean;
}
