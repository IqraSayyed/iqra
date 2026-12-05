import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Navbar } from "../components/Navbar";
import { profile } from "../data/profile";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile.email) {
      toast.error(
        "The contact form isn't connected yet — reach out via GitHub or LinkedIn.",
      );
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email app…");
    setForm({ name: "", email: "", message: "" });
  };

  const inputClasses =
    "w-full px-0 py-3 bg-transparent border-b-2 border-[hsl(30,15%,80%)] focus:border-[hsl(42,70%,50%)] outline-none font-serif text-xl text-[hsl(30,10%,15%)] placeholder:text-[hsl(30,10%,60%)] transition-colors";

  return (
    <div className="min-h-screen bg-[hsl(30,25%,95%)]">
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-44px)]">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto text-center"
          >
            <h1 className="font-serif text-5xl md:text-7xl leading-tight text-[hsl(30,10%,15%)] tracking-tight mb-4">
              <span className="inline-flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
                <span className="opacity-60">&quot;</span>
                Let&apos;s
                <motion.span
                  initial={{ scale: 0.8, opacity: 0, y: 0 }}
                  animate={{ scale: 1, opacity: 1, y: [0, -5, 0] }}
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
                  className="inline-block w-14 h-14 md:w-18 md:h-18 rounded-xl overflow-hidden align-middle mx-1"
                >
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </motion.span>
                <span className="text-[hsl(42,70%,50%)] italic">talk</span>
                <span className="opacity-60">&quot;</span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-[hsl(30,10%,40%)] font-sans text-lg mb-12 max-w-md mx-auto"
            >
              Have a project in mind? I&apos;d love to hear about it.
            </motion.p>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              onSubmit={handleSubmit}
              className="space-y-6 text-left"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs uppercase tracking-wider text-[hsl(30,10%,40%)] mb-2 font-sans"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className={inputClasses}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs uppercase tracking-wider text-[hsl(30,10%,40%)] mb-2 font-sans"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  className={inputClasses}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-wider text-[hsl(30,10%,40%)] mb-2 font-sans"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  maxLength={1000}
                  rows={4}
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  className={`${inputClasses} resize-none`}
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-8 px-8 py-4 bg-[hsl(30,10%,15%)] text-[hsl(30,25%,95%)] rounded-full font-sans text-sm tracking-wide hover:bg-[hsl(30,10%,25%)] transition-colors"
              >
                Send Message →
              </motion.button>
            </motion.form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-[hsl(30,10%,40%)] font-sans"
            >
              {profile.email && (
                <div>
                  <span className="uppercase tracking-wider text-xs opacity-60">
                    Email
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block hover:text-[hsl(42,70%,45%)] transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              )}
              {profile.phone && (
                <div>
                  <span className="uppercase tracking-wider text-xs opacity-60">
                    Phone
                  </span>
                  <p className="mt-1">{profile.phone}</p>
                </div>
              )}
              {profile.location && (
                <div>
                  <span className="uppercase tracking-wider text-xs opacity-60">
                    Location
                  </span>
                  <p className="mt-1">{profile.location.city}</p>
                </div>
              )}
              <div>
                <span className="uppercase tracking-wider text-xs opacity-60">
                  GitHub
                </span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block hover:text-[hsl(42,70%,45%)] transition-colors"
                >
                  @{profile.githubUrl.split("/").pop()}
                </a>
              </div>
              {profile.linkedinUrl && (
                <div>
                  <span className="uppercase tracking-wider text-xs opacity-60">
                    LinkedIn
                  </span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block hover:text-[hsl(42,70%,45%)] transition-colors"
                  >
                    Connect
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
