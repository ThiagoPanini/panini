import { cn } from "@/lib/utils";
import type { ProjectEntry } from "@/types/content";

interface ProjectCardProps {
  project: ProjectEntry;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Wrapper = project.url ? "a" : "div";
  const wrapperProps = project.url
    ? {
        href: project.url,
        target: "_blank" as const,
        rel: "noopener noreferrer",
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "group flex flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-[var(--duration-normal)] sm:p-8",
        project.url && "hover:border-[var(--color-accent)] hover:shadow-lg",
        project.featured && "ring-1 ring-[var(--color-accent)]/20"
      )}
    >
      {project.featured && (
        <span className="mb-3 w-fit rounded-full bg-[var(--color-accent-muted)] px-3 py-0.5 text-xs font-medium text-[var(--color-accent)]">
          Featured
        </span>
      )}

      <h3 className="text-lg font-semibold text-[var(--color-card-foreground)] sm:text-xl">
        {project.title}
        {project.url && (
          <span
            className="ml-1 inline-block transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
            aria-hidden="true"
          >
            ↗
          </span>
        )}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
        {project.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-[var(--color-section-alt)] px-2.5 py-1 text-xs font-medium text-[var(--color-muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </Wrapper>
  );
}
