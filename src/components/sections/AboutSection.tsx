"use client";

import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function AboutSection() {
  return (
    <Section id="about" alternate>
      <AnimatedSection>
        <h2 className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
          About
        </h2>
        <div className="mt-6 max-w-[var(--max-width-narrow)]">
          <p className="text-base leading-relaxed text-[var(--color-muted-foreground)] sm:text-lg">
            {profile.summary}
          </p>
        </div>
      </AnimatedSection>
    </Section>
  );
}
