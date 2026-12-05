import data from "./github.generated.json";

const info = data.profile;
const personal = data.personalization;

function resolveAsset(path: string | null): string | null {
  if (!path) return null;
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: { city: string; country: string } | null;
  email: string | null;
  phone: string | null;
  website: string | null;
  resumeUrl: string | null;
  avatar: string;
  bio: string;
  githubUrl: string;
  linkedinUrl: string | null;
  twitterUrl: string | null;
}

export const profile: Profile = {
  name: info.name ?? info.login,
  title: personal.title,
  tagline: personal.tagline,
  location: personal.location,
  email: personal.email,
  phone: personal.phone,
  website: personal.website,
  resumeUrl: resolveAsset(personal.resumeUrl),
  avatar: resolveAsset(personal.photo) || info.avatarUrl,
  bio: personal.bio,
  githubUrl: personal.socials.github ?? info.htmlUrl,
  linkedinUrl: personal.socials.linkedin,
  twitterUrl: personal.socials.twitter,
};
