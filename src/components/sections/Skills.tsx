import { motion } from "framer-motion";
import { skillCategories } from "../../data/resume";
import { Star } from "../Star";

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 md:py-32 border-t border-[hsl(30,15%,88%)]"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[hsl(30,10%,15%)] tracking-tight mb-16 flex items-center gap-4">
            <Star active /> What I{" "}
            <span className="italic text-[hsl(42,70%,50%)]">do</span>
          </h2>
          <div className="space-y-12">
            {skillCategories.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <h3 className="font-sans text-xs uppercase tracking-wider text-[hsl(30,10%,50%)] mb-4 flex items-center gap-2">
                  <Star className="text-xs" /> {group.category}
                </h3>
                <p className="font-serif text-2xl md:text-3xl text-[hsl(30,10%,30%)] leading-relaxed">
                  {group.skills.split(", ").map((skill, skillIndex, arr) => (
                    <span key={skill}>
                      <span className={skillIndex % 2 === 0 ? "italic" : ""}>
                        {skill}
                      </span>
                      {skillIndex < arr.length - 1 && (
                        <span className="text-[hsl(42,70%,50%)]"> · </span>
                      )}
                    </span>
                  ))}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
