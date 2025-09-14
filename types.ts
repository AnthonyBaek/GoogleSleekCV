
export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Email';
  url: string;
}

export interface Skill {
  category: string;
  technologies: string[];
}

export interface Experience {
  date: string;
  title: string;
  company: string;
  description: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface EducationItem {
    degree: string;
    institution: string;
    date: string;
}

export interface CVData {
  name: string;
  title: string;
  summary: string[];
  socials: SocialLink[];
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  education: EducationItem[];
}
