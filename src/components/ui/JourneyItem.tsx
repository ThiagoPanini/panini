import type { StudyMilestone } from "@/types/content";

interface JourneyItemProps {
  milestone: StudyMilestone;
  isLast?: boolean;
}

export function JourneyItem({ milestone, isLast }: JourneyItemProps) {
  return (
    <div className="relative flex gap-6 pb-8 sm:gap-8">
      {/* Timeline connector */}
      <div className="flex flex-col items-center">
        <div className="h-3 w-3 shrink-0 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-background)]" />
        {!isLast && (
          <div className="w-px flex-1 bg-[var(--color-border)]" />
        )}
      </div>

      {/* Content */}
      <div className="-mt-0.5 flex-1 pb-2">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
          <h3 className="text-base font-semibold text-[var(--color-foreground)] sm:text-lg">
            {milestone.title}
          </h3>
          <span className="text-sm text-[var(--color-muted)]">
            {milestone.period}
          </span>
        </div>

        {milestone.institution && (
          <p className="mt-1 text-sm font-medium text-[var(--color-accent)]">
            {milestone.institution}
          </p>
        )}

        {milestone.description && (
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
            {milestone.description}
          </p>
        )}
      </div>
    </div>
  );
}
