export type ProjectCategory = 'Todos' | 'Residencial' | 'Comercial';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  location: string;
  year: string;
  area: string;
  summary: string;
  narrative: string;
  materials: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface StudioMetric {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  projectType: 'Residencial' | 'Comercial' | 'Consultoria';
  area: string;
  message: string;
}
