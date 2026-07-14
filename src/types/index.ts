export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image?: string;
  tech: string[];
  github: string;
  demo?: string;
  features: string[];
  architecture: string;
}

export interface Skill {
  name: string;
  iconName: string;
  category: "Languages" | "Frontend" | "Backend" | "Database" | "Tools" | "Concepts";
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  specialization: string;
  cgpa: string;
  duration: string;
  details: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface CodingProfile {
  platform: string;
  solved: string;
  target?: string;
  rating?: string;
  profileUrl: string;
  iconName: string;
}

export interface Profile {
  name: string;
  title: string;
  shortBio: string;
  fullBio: string[];
  avatarUrl: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  stats: { label: string; value: string }[];
}
