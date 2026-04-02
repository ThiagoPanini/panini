import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  alternate?: boolean;
}

export function Section({ id, children, className, alternate }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "px-4 py-12 sm:px-6 sm:py-16 md:px-8 md:py-20 lg:py-28",
        alternate && "bg-[var(--color-section-alt)]",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[var(--max-width-content)]">
        {children}
      </div>
    </section>
  );
}
