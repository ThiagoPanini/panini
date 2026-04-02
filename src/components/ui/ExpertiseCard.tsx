import type { ExpertiseArea } from "@/types/content";

interface ExpertiseCardProps {
  expertise: ExpertiseArea;
}

export function ExpertiseCard({ expertise }: ExpertiseCardProps) {
  return (
    <div className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-[var(--duration-normal)] hover:border-[var(--color-accent)] hover:shadow-lg sm:p-8">
      {expertise.icon && (
        <span className="text-3xl" role="img" aria-hidden="true">
          {expertise.icon}
        </span>
      )}
      <h3 className="mt-4 text-lg font-semibold text-[var(--color-card-foreground)] sm:text-xl">
        {expertise.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
        {expertise.description}
      </p>
    </div>
  );
}
