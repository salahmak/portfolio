import en from '../data/portfolio.en.json';
import fr from '../data/portfolio.fr.json';
import type { Language } from '../i18n/languages';
import useLanguage from './useLanguage';

export interface PortfolioData {
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineHighlight: string;
    subline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  availability: {
    status: string;
    location: string;
    response: string;
    focus: string;
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  about: {
    name: string;
    title: string;
    bio: string;
    resume: string;
    image: string;
    social: {
      github: string;
      linkedin: string;
      devpost?: string;
    };
  };
  skills: Array<{
    category: string;
    items: string[];
  }>;
  experience: Array<{
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  projects: Array<{
    title: string;
    description: string;
    technologies: string[];
    image: string;
    category?: 'CLIENT' | 'PRODUCT' | 'ACADEMIC';
    featured?: boolean;
    role?: string;
    year?: string;
    outcome?: string;
    metrics?: string[];
    github?: string;
    demo?: string;
    dataset?: string;
  }>;
  testimonials: Array<{
    name: string;
    position: string;
    company: string;
    image: string;
    text: string;
  }>;
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

// One full content file per language. Keep links, images and ordering in sync across them.
const CONTENT: Record<Language, PortfolioData> = {
  en: en as PortfolioData,
  fr: fr as PortfolioData,
};

export default function usePortfolioData(): PortfolioData {
  const { language } = useLanguage();
  return CONTENT[language];
}
