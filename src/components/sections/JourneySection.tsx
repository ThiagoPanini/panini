"use client";

import { journey } from "@/data/journey";
import { Section } from "@/components/layout/Section";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { JourneyItem } from "@/components/ui/JourneyItem";

export function JourneySection() {
  return (
    <Section id="journey">
      <AnimatedSection>
        <h2 className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
          Learning Journey
        </h2>
        <p className="mt-3 max-w-[var(--max-width-narrow)] text-base text-[var(--color-muted-foreground)] sm:text-lg">
          Key milestones in a continuous path of learning and professional
          growth.
        </p>
      </AnimatedSection>

      <StaggerContainer className="mt-10 max-w-[var(--max-width-narrow)]">
        {journey.map((milestone, index) => (
          <StaggerItem key={milestone.title}>
            <JourneyItem
              milestone={milestone}
              isLast={index === journey.length - 1}
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
