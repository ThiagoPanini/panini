import { test, expect } from "@playwright/test";

test.describe("Homepage", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders all 7 sections", async ({ page }) => {
    const sections = [
      "home",
      "about",
      "expertise",
      "projects",
      "journey",
      "metrics",
      "contact",
    ];

    for (const id of sections) {
      const section = page.locator(`#${id}`);
      await expect(section).toBeAttached();
    }
  });

  test("displays hero section with professional identity", async ({
    page,
  }) => {
    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();
    await expect(h1).not.toBeEmpty();

    const hero = page.locator("#home");
    await expect(hero).toContainText("Data");
    await expect(hero).toContainText("Development");
    await expect(hero).toContainText("Analytics");
  });

  test("navigation links are visible on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    const nav = page.locator('nav[aria-label="Main"]');
    await expect(nav).toBeVisible();

    const links = nav.locator("a");
    const count = await links.count();
    expect(count).toBeGreaterThanOrEqual(5);
  });

  test("mobile menu opens and closes", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });

    const menuButton = page.locator('button[aria-label="Open menu"]');
    await expect(menuButton).toBeVisible();

    await menuButton.click();

    const mobileNav = page.locator('nav[aria-label="Mobile"]');
    await expect(mobileNav).toBeVisible();

    const closeButton = page.locator('button[aria-label="Close menu"]');
    await closeButton.click();

    await expect(mobileNav).not.toBeVisible();
  });

  test("renders correctly at 320px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/");

    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();

    // No horizontal scroll
    const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 1);
  });

  test("renders correctly at 1440px viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const h1 = page.locator("h1");
    await expect(h1).toBeVisible();

    const contactSection = page.locator("#contact");
    await expect(contactSection).toBeAttached();
  });

  test("all navigation links have valid targets", async ({ page }) => {
    const navLinks = page.locator('nav[aria-label="Main"] a');
    const count = await navLinks.count();

    for (let i = 0; i < count; i++) {
      const href = await navLinks.nth(i).getAttribute("href");
      expect(href).toBeTruthy();
      if (href?.startsWith("#")) {
        const targetId = href.replace("#", "");
        const target = page.locator(`#${targetId}`);
        await expect(target).toBeAttached();
      }
    }
  });
});
