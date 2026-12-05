import { motion } from "framer-motion";
import { certifications } from "../../data/resume";
import { Star } from "../Star";

export function Certifications() {
  return (
    <section
      id="certifications"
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
            <Star active /> What I&apos;ve{" "}
            <span className="italic text-[hsl(42,70%,50%)]">earned</span>
          </h2>
          <div className="space-y-12">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex flex-col md:flex-row md:gap-12">
                  <div className="md:w-48 flex-shrink-0 mb-4 md:mb-0">
                    <div className="flex items-center gap-3">
                      <Star active className="hidden md:block" />
                      <span className="font-sans text-sm text-[hsl(30,10%,50%)]">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-3xl md:text-4xl text-[hsl(30,10%,15%)] mb-2">
                      {cert.name}
                    </h3>
                    <p className="font-serif text-xl md:text-2xl text-[hsl(42,70%,50%)] italic mb-2">
                      {cert.issuer}
                    </p>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-sm text-[hsl(30,10%,50%)] underline underline-offset-4 decoration-[hsl(42,70%,50%)] hover:text-[hsl(42,70%,45%)] transition-colors"
                      >
                        View credential
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
