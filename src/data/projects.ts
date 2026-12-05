import data from "./github.generated.json";

export interface Project {
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  languages: Record<string, number>;
  topics: string[];
  stars: number;
  createdAt: string;
  pushedAt: string;
  featured: boolean;
}

export const projects = data.projects as unknown as Project[];

export const featuredProjects = projects.filter((project) => project.featured);

export function projectLanguages(project: Project): string[] {
  const languages = Object.keys(project.languages ?? {});
  if (languages.length > 0) return languages;
  return project.language ? [project.language] : [];
}
