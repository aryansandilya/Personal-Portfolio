export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'languages' | 'tools';
  icon: string; // lucide icon name
  level: number; // 0 to 100 for visual progress bars or stats
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string; // Gradient description or visual asset representation
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
}

export interface GithubStats {
  username: string;
  reposCount: number;
  starsCount: number;
  contributionsThisYear: number;
  topLanguages: { name: string; percentage: number; color: string }[];
}
