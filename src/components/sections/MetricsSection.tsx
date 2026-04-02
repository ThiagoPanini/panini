"use client";

import { metrics } from "@/data/metrics";
import { Section } from "@/components/layout/Section";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/AnimatedSection";
import { MetricCard } from "@/components/ui/MetricCard";

export function MetricsSection() {
  return (
    <Section id="metrics" alternate>
      <AnimatedSection>
        <h2 className="sr-only">Professional Metrics</h2>
      </AnimatedSection>

      <StaggerContainer className="grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
        {metrics.map((metric) => (
          <StaggerItem key={metric.label}>
            <MetricCard metric={metric} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  );
}
