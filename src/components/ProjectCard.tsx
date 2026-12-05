import { projectLanguages, type Project } from "../data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col h-full rounded-2xl border border-[hsl(30,15%,85%)] bg-[hsl(30,22%,93%)] p-6 transition-colors hover:border-[hsl(42,70%,50%)]">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-serif text-2xl text-[hsl(30,10%,15%)]">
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

      <p className="flex-1 font-sans text-[hsl(30,10%,40%)] leading-relaxed">
        {project.description ?? "No description yet."}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {projectLanguages(project)
          .slice(0, 5)
          .map((language) => (
            <span
              key={language}
              className="rounded-full border border-[hsl(30,15%,82%)] px-3 py-1 font-sans text-xs text-[hsl(30,10%,45%)]"
            >
              {language}
            </span>
          ))}
      </div>

      <div className="mt-5 flex items-center gap-5 font-sans text-sm">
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
    </article>
  );
}
