import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { featuredProjects } from "../../data/projects";
import { ProjectCard } from "../ProjectCard";
import { Star } from "../Star";

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="py-24 md:py-32 border-t border-[hsl(30,15%,88%)]"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[hsl(30,10%,15%)] tracking-tight mb-16 flex items-center gap-4">
            <Star active /> Things I&apos;ve{" "}
            <span className="italic text-[hsl(42,70%,50%)]">built</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="font-sans text-sm tracking-wide text-[hsl(42,70%,45%)] hover:text-[hsl(42,70%,40%)] transition-colors"
            >
              View all projects →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
