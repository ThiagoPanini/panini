"use client";

import { projects } from "@/data/projects";
import { Section } from "@/components/layout/Section";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsSection() {
  return (
    <Section id="projects" alternate>
      <AnimatedSection>
        <h2 className="text-2xl font-bold text-[var(--color-foreground)] sm:text-3xl">
          Selected Projects
        </h2>
        <p className="mt-3 max-w-[var(--max-width-narrow)] text-base text-[var(--color-muted-foreground)] sm:text-lg">
          A selection of projects spanning data engineering, software
          development, and analytics.
        </p>
      </AnimatedSection>

      <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
