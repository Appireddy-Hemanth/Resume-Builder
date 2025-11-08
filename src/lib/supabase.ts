import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Language = {
  language: string;
  proficiency: 'native' | 'fluent' | 'intermediate' | 'basic';
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  credentialUrl: string;
};

export type VolunteerWork = {
  id: string;
  organization: string;
  role: string;
  cause: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
};

export type SocialLinks = {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  website?: string;
  email?: string;
};

export type Resume = {
  id: string;
  user_id: string;
  title: string;
  template: string;
  personal_info: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  languages: Language[];
  certifications: Certification[];
  volunteer_work: VolunteerWork[];
  social_links: SocialLinks;
  skills: string[];
  achievements: string[];
  created_at: string;
  updated_at: string;
};

export type PersonalInfo = {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

export type Experience = {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link: string;
};
