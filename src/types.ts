export interface Skill {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'data' | 'tools';
  detail: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  highlights: string[];
  liveUrl?: string;
  githubUrl?: string;
  screenshot?: string;
  visual?: 'uhei' | 'emergencylink' | 'codereview' | 'eventhub';
  featured: boolean;
  status: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  branch: string;
  description: string[];
  tech: string[];
}
