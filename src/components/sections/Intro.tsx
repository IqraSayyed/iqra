import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import { EditorialLink } from "../EditorialLink";

export function Intro() {
  return (
    <section
      id="intro"
      className="flex items-center justify-center min-h-[calc(100vh-44px)]"
    >
      <div className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight text-[hsl(30,10%,15%)] tracking-tight">
            <span className="inline-flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
              <span className="opacity-60">&quot;</span>
              I&apos;m
              <motion.span
                initial={{ scale: 0.8, opacity: 0, y: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
                transition={{
                  scale: { delay: 0.3, duration: 0.5 },
                  opacity: { delay: 0.3, duration: 0.5 },
                  y: {
                    delay: 0.8,
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="inline-block w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-2xl overflow-hidden align-middle mx-1"
              >
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </motion.span>
              <span className="text-[hsl(42,70%,50%)] italic">
                {profile.name.split(" ")[0]}
              </span>
            </span>
            <br />
            <span className="inline-flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
              a
              <motion.span
                initial={{ scale: 0.8, opacity: 0, y: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -5, 0] }}
                transition={{
                  scale: { delay: 0.5, duration: 0.5 },
                  opacity: { delay: 0.5, duration: 0.5 },
                  y: {
                    delay: 1.2,
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="inline-block w-14 h-14 md:w-18 md:h-18 lg:w-20 lg:h-20 rounded-xl overflow-hidden align-middle mx-1"
              >
                <img
                  src="https://images.pexels.com/photos/1766604/pexels-photo-1766604.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop"
                  alt="Notebook"
                  className="w-full h-full object-cover"
                />
              </motion.span>
              <span className="text-[hsl(42,70%,50%)]">data science</span>
              student who
            </span>
            <br />
            <span className="inline-flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
              builds
              <motion.span
                initial={{ scale: 0.8, opacity: 0, y: 0 }}
                animate={{ scale: 1, opacity: 1, y: [0, -4, 0] }}
                transition={{
                  scale: { delay: 0.7, duration: 0.5 },
                  opacity: { delay: 0.7, duration: 0.5 },
                  y: {
                    delay: 1.5,
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="inline-block w-12 h-12 md:w-16 md:h-16 lg:w-18 lg:h-18 rounded-lg overflow-hidden align-middle mx-1"
              >
                <img
                  src="https://images.pexels.com/photos/1172018/pexels-photo-1172018.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop"
                  alt="Ideas"
                  className="w-full h-full object-cover"
                />
              </motion.span>
              <span className="italic text-[hsl(42,70%,50%)]">things</span>
              <span className="opacity-60">&quot;</span>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-16 flex flex-wrap justify-center gap-12"
          >
            {profile.location && (
              <EditorialLink
                href={`https://maps.google.com/?q=${encodeURIComponent(
                  profile.location.city,
                )}`}
                external
              >
                <span className="italic">{profile.location.city}</span>
              </EditorialLink>
            )}
            {profile.email && (
              <EditorialLink href={`mailto:${profile.email}`}>
                {profile.email}
              </EditorialLink>
            )}
            {profile.phone && (
              <EditorialLink
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                <span className="italic">{profile.phone}</span>
              </EditorialLink>
            )}
            {profile.resumeUrl && (
              <EditorialLink href={profile.resumeUrl} external>
                <span className="italic">Résumé</span>
              </EditorialLink>
            )}
            <EditorialLink href={profile.githubUrl} external>
              <span className="italic">GitHub</span>
            </EditorialLink>
            {profile.linkedinUrl && (
              <EditorialLink href={profile.linkedinUrl} external>
                <span className="italic">LinkedIn</span>
              </EditorialLink>
            )}
            {profile.twitterUrl && (
              <EditorialLink href={profile.twitterUrl} external>
                <span className="italic">Twitter</span>
              </EditorialLink>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
