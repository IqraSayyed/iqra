import data from "./github.generated.json";

export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string | null;
  description: string;
  current: boolean;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  location: string;
  details: string;
}

export interface Language {
  language: string;
  proficiency: string;
}

export interface SkillCategory {
  category: string;
  skills: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  link: string | null;
}

const personal = data.personalization;

export const experience = personal.experience as unknown as Experience[];
export const education = personal.education as unknown as Education[];
export const languages = personal.languages as unknown as Language[];
export const skillCategories = personal.skills as unknown as SkillCategory[];
export const certifications =
  personal.certifications as unknown as Certification[];

export function formatMonthYear(value: string): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}
