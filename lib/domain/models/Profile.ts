import type { Month } from "../tenure";

export interface Profile {
  name: string;
  title: string;
  image: string;
  about: string;
}

export interface SkillGroup {
  category:
    | "frontend"
    | "react_ecosystem"
    | "tanstack"
    | "ui_libraries"
    | "backend"
    | "api"
    | "database"
    | "messaging"
    | "ai"
    | "devops"
    | "tools"
    | "testing";
  items: readonly string[];
}

export type Experience = {
  id: string;
  company: string;
  position: string;
  description?: string;
} & (
  | { current: true; startMonth: Month; durationMonths?: never }
  | { current?: false; startMonth?: never; durationMonths: number }
);

export type ProjectDetails = {
  id: string;
  type: "main" | "mini";
  owner?: "treata" | "eateasily" | "galaxy" | "personal" | "freelance";
  technologies?: readonly string[];
  url?: string;
};

export type ProjectCopy = { title: string; description: string };
export type Project = ProjectDetails & ProjectCopy;

export interface Social {
  id: string;
  platform: string;
  username: string;
  url: string;
  icon: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  major: string;
  status: string;
}

export interface Contact {
  telegram: string;
  phone: string;
}

export interface CVData {
  profile: Profile;
  skills: readonly SkillGroup[];
  experiences: Experience[];
  projects: Project[];
  socials: Social[];
  education: Education[];
  contact: Contact;
}
