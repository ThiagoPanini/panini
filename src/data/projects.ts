import type { ProjectEntry } from "@/types/content";

export const projects: ProjectEntry[] = [
  {
    title: "Data Pipeline Framework",
    description:
      "An open-source Python framework for building modular, testable data pipelines with built-in observability and data quality checks.",
    tags: ["Python", "Data Engineering", "Open Source"],
    url: "https://github.com/ThiagoPanini",
    featured: true,
  },
  {
    title: "Analytics Dashboard Platform",
    description:
      "A self-service analytics platform enabling teams to build interactive dashboards from multiple data sources with real-time refresh capabilities.",
    tags: ["Python", "Analytics", "Visualization"],
    featured: true,
  },
  {
    title: "Cloud Infrastructure Toolkit",
    description:
      "A collection of reusable infrastructure-as-code modules for provisioning data platforms on AWS, with integrated CI/CD and monitoring.",
    tags: ["AWS", "Terraform", "DevOps"],
    featured: false,
  },
  {
    title: "ML Feature Store",
    description:
      "A lightweight feature store for managing and serving machine learning features with versioning, lineage tracking, and automated validation.",
    tags: ["Machine Learning", "Python", "Data Engineering"],
    featured: false,
  },
];
