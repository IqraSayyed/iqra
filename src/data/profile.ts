export interface Profile {
  name: string;
  title: string;
  location: { city: string; country: string };
  website: string;
  email: string;
  phone: string;
  avatar: string;
  bio: string;
  skills: string;
}

export const profile: Profile = {
  name: "Elena Voss",
  title: "WRITER & CONSULTANT",
  location: { city: "Brooklyn, New York", country: "USA" },
  website: "www.elenavoss.co",
  email: "hello@elenavoss.co",
  phone: "347-555-0192",
  avatar:
    "https://images.pexels.com/photos/4491490/pexels-photo-4491490.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
  bio: "I help brands find their voice. With 12 years crafting narratives for startups, Fortune 500s, and everything in between, I transform complex ideas into stories that resonate. My work spans brand strategy, content systems, and creative consulting—always with the belief that the right words can change everything.",
  skills:
    "Brand Strategy, Storytelling, Content Systems, Creative Direction, Workshop Facilitation, Editorial Strategy, Copywriting, Brand Voice, Narrative Design, Strategic Consulting",
};
