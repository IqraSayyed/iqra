import { motion } from "framer-motion";
import { languages } from "../../data/resume";
import { Star } from "../Star";

export function Languages() {
  return (
    <section
      id="languages"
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
            <span className="italic text-[hsl(42,70%,50%)]">speak</span>
          </h2>
          <div className="flex flex-wrap gap-x-16 gap-y-8">
            {languages.map((item, index) => (
              <motion.div
                key={item.language}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3"
              >
                <Star active />
                <div>
                  <span className="font-serif text-2xl md:text-3xl text-[hsl(30,10%,15%)]">
                    {item.language}
                  </span>
                  <span className="font-serif text-lg md:text-xl text-[hsl(30,10%,50%)] italic ml-3">
                    {item.proficiency}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
