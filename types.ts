export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI' | 'Cloud' | 'Research' | 'Other';
  description: string;
  bullets: string[];
  tags: string[];
  date: string;
  metrics?: string[];
  architecture?: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  metrics: { label: string; value: string }[];
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
  location: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: 'Expert' | 'Advanced' | 'Intermediate'; icon?: string }[];
}

export interface Certification {
  name: string;
  issuer: string;
  type: 'Ranking' | 'AWS/Cloud' | 'Job Simulation' | 'Technical' | 'Professional';
  details?: string;
}
