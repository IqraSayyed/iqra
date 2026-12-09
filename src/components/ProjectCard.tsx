import { projectLanguages, type Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-0.5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[hsl(42,70%,60%)]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-[hsl(205,60%,72%)]/30 blur-3xl"
      />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-serif text-xl text-[hsl(30,10%,15%)]">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[hsl(42,70%,45%)] transition-colors"
            >
              {project.name}
            </a>
          </h3>
          {project.stars > 0 && (
            <span className="shrink-0 font-sans text-xs text-[hsl(30,10%,50%)]">
              ★ {project.stars}
            </span>
          )}
        </div>

        <p className="flex-1 font-sans text-[0.9375rem] text-[hsl(30,10%,40%)] leading-relaxed">
          {project.description ?? "No description yet."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {projectLanguages(project)
            .slice(0, 5)
            .map((language) => (
              <span
                key={language}
                className="rounded-full border border-white/60 bg-white/30 px-3 py-1 font-sans text-xs text-[hsl(30,10%,45%)]"
              >
                {language}
              </span>
            ))}
        </div>

        <div className="mt-4 flex items-center gap-5 font-sans text-sm">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[hsl(42,70%,45%)] hover:text-[hsl(42,70%,40%)] transition-colors"
          >
            Repository →
          </a>
          {project.homepage && (
            <a
              href={project.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[hsl(30,10%,45%)] hover:text-[hsl(30,10%,15%)] transition-colors"
            >
              Live demo →
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
