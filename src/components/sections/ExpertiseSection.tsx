"use client";

import { expertise } from "@/data/expertise";
import { Section } from "@/components/layout/Section";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { ExpertiseCard } from "@/components/ui/ExpertiseCard";

export function ExpertiseSection() {
  return (
    <Section id="expertise">
      <AnimatedSection>
        <h2 className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
          Areas of Expertise
        </h2>
        <p className="mt-3 max-w-[var(--max-width-narrow)] text-base text-[var(--color-muted-foreground)] sm:text-lg">
          Specialized in three interconnected domains that drive modern
          data-driven organizations.
        </p>
      </AnimatedSection>

      <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {expertise.map((area) => (
          <StaggerItem key={area.title}>
            <ExpertiseCard expertise={area} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
