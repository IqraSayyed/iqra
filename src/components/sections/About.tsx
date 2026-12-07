import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import { Star } from "../Star";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[hsl(30,10%,15%)] tracking-tight mb-12 flex items-center gap-4">
            <Star active /> About{" "}
            <span className="italic text-[hsl(42,70%,50%)]">me</span>
          </h2>
          <div className="space-y-6 font-serif text-2xl md:text-3xl text-[hsl(30,10%,35%)] leading-relaxed">
            {profile.bio
              .split(/\n\s*\n/)
              .filter(Boolean)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
