import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility", () => {
  test("homepage has no critical accessibility violations", async ({
    page,
  }) => {
    await page.goto("/");

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const critical = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    if (critical.length > 0) {
      const summary = critical.map(
        (v) =>
          `${v.impact}: ${v.id} - ${v.description} (${v.nodes.length} instance(s))`
      );
      console.error("Accessibility violations:", summary.join("\n"));
    }

    expect(critical).toHaveLength(0);
  });

  test("page has correct heading hierarchy", async ({ page }) => {
    await page.goto("/");

    const headings = await page.evaluate(() => {
      const elements = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
      return Array.from(elements).map((el) => ({
        tag: el.tagName.toLowerCase(),
        text: el.textContent?.trim() || "",
        isVisible:
          window.getComputedStyle(el).display !== "none" ||
          el.classList.contains("sr-only"),
      }));
    });

    // Exactly one h1
    const h1s = headings.filter((h) => h.tag === "h1");
    expect(h1s).toHaveLength(1);

    // h1 should be the professional name
    expect(h1s[0].text).not.toBe("");
  });

  test("all interactive elements are keyboard accessible", async ({
    page,
  }) => {
    await page.goto("/");

    // Tab through the page and collect focused elements
    const focusableElements: string[] = [];

    for (let i = 0; i < 30; i++) {
      await page.keyboard.press("Tab");
      const tagName = await page.evaluate(
        () => document.activeElement?.tagName?.toLowerCase() || "none"
      );
      if (tagName === "body") break;
      focusableElements.push(tagName);
    }

    // Should be able to focus on links and buttons
    expect(focusableElements.length).toBeGreaterThan(0);
    expect(
      focusableElements.some((el) => el === "a" || el === "button")
    ).toBe(true);
  });

  test("images have alt text", async ({ page }) => {
    await page.goto("/");

    const imagesWithoutAlt = await page.evaluate(() => {
      const images = document.querySelectorAll("img");
      return Array.from(images).filter(
        (img) => !img.hasAttribute("alt")
      ).length;
    });

    expect(imagesWithoutAlt).toBe(0);
  });
});
