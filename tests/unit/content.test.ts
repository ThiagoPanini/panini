import { describe, it, expect } from "vitest";
import { profile } from "@/data/profile";
import { expertise } from "@/data/expertise";
import { projects } from "@/data/projects";
import { journey } from "@/data/journey";
import { metrics } from "@/data/metrics";
import { navigation } from "@/data/navigation";

describe("Content Data Validation", () => {
  describe("Profile", () => {
    it("has a non-empty name", () => {
      expect(profile.name.trim()).not.toBe("");
    });

    it("has a non-empty role", () => {
      expect(profile.role.trim()).not.toBe("");
    });

    it("has a non-empty tagline", () => {
      expect(profile.tagline.trim()).not.toBe("");
    });

    it("has a non-empty summary", () => {
      expect(profile.summary.trim()).not.toBe("");
    });

    it("has at least 3 domains", () => {
      expect(profile.domains.length).toBeGreaterThanOrEqual(3);
    });

    it("has non-empty domain entries", () => {
      profile.domains.forEach((domain) => {
        expect(domain.trim()).not.toBe("");
      });
    });

    it("has at least 1 social link", () => {
      expect(profile.socialLinks.length).toBeGreaterThanOrEqual(1);
    });

    it("has valid social link URLs", () => {
      profile.socialLinks.forEach((link) => {
        expect(link.url).toMatch(/^https?:\/\//);
      });
    });

    it("has non-empty social link labels", () => {
      profile.socialLinks.forEach((link) => {
        expect(link.label.trim()).not.toBe("");
      });
    });
  });

  describe("Expertise", () => {
    it("has at least 3 expertise areas", () => {
      expect(expertise.length).toBeGreaterThanOrEqual(3);
    });

    it("has non-empty titles and descriptions", () => {
      expertise.forEach((area) => {
        expect(area.title.trim()).not.toBe("");
        expect(area.description.trim()).not.toBe("");
      });
    });
  });

  describe("Projects", () => {
    it("has at least 3 project entries", () => {
      expect(projects.length).toBeGreaterThanOrEqual(3);
    });

    it("has non-empty titles and descriptions", () => {
      projects.forEach((project) => {
        expect(project.title.trim()).not.toBe("");
        expect(project.description.trim()).not.toBe("");
      });
    });

    it("has at least one tag per project", () => {
      projects.forEach((project) => {
        expect(project.tags.length).toBeGreaterThanOrEqual(1);
      });
    });

    it("has valid URLs when present", () => {
      projects.forEach((project) => {
        if (project.url) {
          expect(project.url).toMatch(/^https?:\/\//);
        }
      });
    });
  });

  describe("Journey", () => {
    it("has at least 1 milestone", () => {
      expect(journey.length).toBeGreaterThanOrEqual(1);
    });

    it("has non-empty titles and periods", () => {
      journey.forEach((milestone) => {
        expect(milestone.title.trim()).not.toBe("");
        expect(milestone.period.trim()).not.toBe("");
      });
    });
  });

  describe("Metrics", () => {
    it("has at least 4 metrics", () => {
      expect(metrics.length).toBeGreaterThanOrEqual(4);
    });

    it("has non-empty labels and values", () => {
      metrics.forEach((metric) => {
        expect(metric.label.trim()).not.toBe("");
        expect(metric.value.trim()).not.toBe("");
      });
    });
  });

  describe("Navigation", () => {
    it("has at least 5 navigation items", () => {
      expect(navigation.length).toBeGreaterThanOrEqual(5);
    });

    it("has valid href values starting with # or /", () => {
      navigation.forEach((item) => {
        expect(item.href).toMatch(/^[#/]/);
      });
    });

    it("has non-empty labels", () => {
      navigation.forEach((item) => {
        expect(item.label.trim()).not.toBe("");
      });
    });
  });
});
