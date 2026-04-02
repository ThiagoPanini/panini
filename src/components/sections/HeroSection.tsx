"use client";

import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function HeroSection() {
  return (
    <Section
      id="home"
      className="flex min-h-[100dvh] items-center py-20 sm:py-24 md:py-28 lg:py-32"
    >
      <AnimatedSection className="w-full">
        <div className="max-w-[var(--max-width-narrow)]">
          <p className="text-sm font-medium tracking-widest text-[var(--color-accent)] uppercase sm:text-base">
            {profile.role}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-5xl md:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted-foreground)] sm:text-xl md:text-2xl">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {profile.domains.map((domain) => (
              <span
                key={domain}
                className="rounded-full border border-[var(--color-border)] px-4 py-1.5 text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                {domain}
              </span>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-6">
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-accent-foreground)] transition-opacity duration-[var(--duration-fast)] hover:opacity-90"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="inline-flex items-center text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-foreground)]"
            >
              View Projects
              <span className="ml-1" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </AnimatedSection>
    </Section>
  );
}
