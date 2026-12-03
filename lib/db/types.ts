export interface Site {
  name: string;
  role: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  instagram: string;
  siteUrl: string;
}

export interface NavItem {
  id: number;
  label: string;
  href: string;
  order: number;
}

export interface SkillGroup {
  id: number;
  title: string;
  icon: string;
  skills: string[];
  order: number;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  points: string[];
  order: number;
}

export interface Education {
  id: number;
  school: string;
  degree: string;
  period: string;
  location: string;
  detail: string;
  order: number;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
  order: number;
}

export interface Image {
  id: number;
  filename: string;
  mimeType: string;
  size: number;
  altText: string | null;
  dataUrl: string;
  projectId: number | null;
  uploadedAt: Date;
}

export interface ProjectWithImages {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  category: string;
  stack: string[];
  highlights: string[];
  challenge: string;
  liveUrl: string | null;
  sourceUrl: string;
  visual: string | null;
  span: string | null;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
  images: Image[];
}

export interface LinkedInPost {
  id: number;
  title: string;
  content: string;
  linkedinUrl: string | null;
  postedAt: Date;
  createdAt: Date;
}

export interface GitHubSyncLog {
  id: number;
  syncedAt: Date;
  reposFound: number;
  reposInserted: number;
  status: string;
}
