import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { ProjectCard } from "../components/ProjectCard";
import { profile } from "../data/profile";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="min-h-screen bg-[hsl(30,25%,95%)]">
      <Navbar />

      <div className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[hsl(30,10%,15%)] tracking-tight">
            <span className="inline-flex items-center gap-4">
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block w-14 h-14 md:w-16 md:h-16 rounded-2xl overflow-hidden"
              >
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </motion.span>
              <span className="italic text-[hsl(42,70%,50%)]">Projects</span>
            </span>
          </h1>
          <p className="mt-6 text-lg text-[hsl(30,10%,40%)] font-sans max-w-xl mx-auto">
            Data science, AI, and software projects — built to learn, break
            things, and make sense of messy data.
          </p>
          <div className="mt-6">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm tracking-wide text-[hsl(42,70%,45%)] hover:text-[hsl(42,70%,40%)] transition-colors"
            >
              More on GitHub →
            </a>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 pb-20">
        <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        <div className="max-w-5xl mx-auto mt-16 text-center">
          <Link
            to="/"
            className="font-sans text-sm text-[hsl(30,10%,50%)] hover:text-[hsl(30,10%,15%)] transition-colors"
          >
            ← Back to resume
          </Link>
        </div>
      </div>
    </div>
  );
}
