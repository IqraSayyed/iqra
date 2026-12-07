import { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import { Intro } from "../components/sections/Intro";
import { About } from "../components/sections/About";
import { Skills } from "../components/sections/Skills";
import { Experience } from "../components/sections/Experience";
import { Education } from "../components/sections/Education";
import { Certifications } from "../components/sections/Certifications";
import { Languages } from "../components/sections/Languages";
import { FeaturedProjects } from "../components/sections/FeaturedProjects";
import { ContactCta } from "../components/sections/ContactCta";
import {
  certifications,
  education,
  experience,
  languages,
} from "../data/resume";

const sections = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  ...(experience.length > 0
    ? [{ id: "experience", label: "Experience" }]
    : []),
  { id: "projects", label: "Projects" },
  ...(education.length > 0 ? [{ id: "education", label: "Education" }] : []),
  ...(certifications.length > 0
    ? [{ id: "certifications", label: "Certifications" }]
    : []),
  ...(languages.length > 0 ? [{ id: "languages", label: "Languages" }] : []),
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const [active, setActive] = useState("intro");

  useEffect(() => {
    const onScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        const { offsetTop, offsetHeight } = element;
        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActive(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[hsl(30,25%,95%)]">
      <Navbar
        sections={sections}
        active={active}
        onSectionClick={scrollToSection}
      />

      <Intro />
      <About />
      <Skills />
      {experience.length > 0 && <Experience />}
      <FeaturedProjects />
      {education.length > 0 && <Education />}
      {certifications.length > 0 && <Certifications />}
      {languages.length > 0 && <Languages />}
      <ContactCta />
    </div>
  );
}
