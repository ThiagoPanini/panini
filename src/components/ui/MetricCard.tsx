import type { ProfessionalMetric } from "@/types/content";

interface MetricCardProps {
  metric: ProfessionalMetric;
}

export function MetricCard({ metric }: MetricCardProps) {
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-[var(--color-foreground)] sm:text-4xl md:text-5xl">
        {metric.value}
      </p>
      <p className="mt-2 text-sm font-semibold text-[var(--color-foreground)] sm:text-base">
        {metric.label}
      </p>
      {metric.context && (
        <p className="mt-1 text-xs text-[var(--color-muted)] sm:text-sm">
          {metric.context}
        </p>
      )}
    </div>
  );
}
