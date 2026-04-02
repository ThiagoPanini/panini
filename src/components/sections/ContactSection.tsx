"use client";

import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function ContactSection() {
  return (
    <Section id="contact">
      <AnimatedSection>
        <div className="mx-auto max-w-[var(--max-width-narrow)] text-center">
          <h2 className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-base text-[var(--color-muted-foreground)] sm:text-lg">
            Interested in working together or just want to say hello? I&apos;d
            love to hear from you.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center rounded-lg bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-accent-foreground)] transition-opacity duration-[var(--duration-fast)] hover:opacity-90"
              >
                Send an Email
              </a>
            )}

            {profile.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-[var(--duration-fast)] hover:text-[var(--color-foreground)]"
              >
                {link.platform}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </Section>
  );
}
