import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import { EditorialLink } from "../EditorialLink";
import { Star } from "../Star";

export function ContactCta() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 border-t border-[hsl(30,15%,88%)]"
    >
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[hsl(30,10%,15%)] tracking-tight mb-8 flex items-center justify-center gap-4">
            <Star active /> Let&apos;s{" "}
            <span className="italic text-[hsl(42,70%,50%)]">talk</span>
          </h2>
          <EditorialLink href="/contact">Get in touch</EditorialLink>
          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex justify-center gap-4">
              <Star active />
              <Star />
              <Star active />
            </div>
            <div className="flex items-center gap-6">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs text-[hsl(30,10%,60%)] hover:text-[hsl(42,70%,50%)] transition-colors"
              >
                GitHub
              </a>
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-[hsl(30,10%,60%)] hover:text-[hsl(42,70%,50%)] transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs text-[hsl(30,10%,60%)] hover:text-[hsl(42,70%,50%)] transition-colors"
                >
                  Résumé
                </a>
              )}
              <Link
                to="/style-guide"
                className="font-sans text-xs text-[hsl(30,10%,60%)] hover:text-[hsl(42,70%,50%)] transition-colors"
              >
                Style Guide
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
