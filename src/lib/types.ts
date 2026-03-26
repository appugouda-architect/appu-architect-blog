export interface Author {
  name: string;
  avatar: string;
  bio?: string;
  twitter?: string;
  linkedin?: string;
  github?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author: Author;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  coverImage: string;
}

export type Category =
  | 'AWS Cloud'
  | 'AI & ML'
  | 'Gen AI'
  | 'Architecture'
  | 'Security'
  | 'LLM'
  | 'Open Source'
  | 'Emerging Tech';

export const CATEGORIES: Category[] = [
  'AWS Cloud',
  'AI & ML',
  'Gen AI',
  'Architecture',
  'Security',
  'LLM',
  'Open Source',
  'Emerging Tech',
];

export const AUTHOR: Author = {
  name: 'Appugouda B. Patil',
  avatar: '/images/author.jpg',
  bio: 'AWS Solutions Architect with 17+ years of experience designing secure, scalable, and cost-optimized cloud-native systems. AWS Certified Solutions Architect Professional.',
  twitter: 'https://x.com/appu_architect',
  linkedin: 'https://linkedin.com/in/appugouda-b-patil',
  github: 'https://github.com/appugouda-architect',
};