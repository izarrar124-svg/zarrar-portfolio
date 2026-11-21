export type ProjectStatus = "live" | "coming-soon";

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  features: string[];
  contribution: string;
  approach: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  thumbnail: ProjectImage;
  gallery: ProjectImage[];
  technologies: string[];
  role: string;
  url?: string;
  featured: boolean;
  status: ProjectStatus;
  caseStudy: ProjectCaseStudy;
}
