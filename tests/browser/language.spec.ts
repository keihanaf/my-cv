import { expect, test } from "@playwright/test";

for (const [source, target, width] of [
  ["fa", "en", 390],
  ["en", "fa", 1440],
] as const) {
  test(
    source + " switches at the cover after scrolling away from contact",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/" + source + "#contact");
      await expect(page.locator("#contact")).toBeInViewport();
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      await expect(page.locator('nav a[href="#about"]')).toHaveAttribute(
        "aria-current",
        "location",
      );
      await page.locator(".language").click();
      await expect(page).toHaveURL("/" + target);
      await expect(page.locator("h1")).toBeInViewport();
      await expect(page.locator("#contact")).not.toBeInViewport();
    },
  );

  test(
    source + " follows the current section and project in both directions",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/" + source + "#contact");
      await expect(page.locator("#contact")).toBeInViewport();
      await page
        .locator("#experience")
        .evaluate((section) => section.scrollIntoView());
      await expect(page.locator('nav a[href="#experience"]')).toHaveAttribute(
        "aria-current",
        "location",
      );
      const position = await page.evaluate(() => window.scrollY);
      await page.locator(".language").focus();
      expect(await page.evaluate(() => window.scrollY)).toBe(position);
      await page.keyboard.press("Enter");
      await expect(page).toHaveURL("/" + target + "#experience");
      await expect(page.locator("#experience-title")).toBeInViewport();

      const project = page.locator('[data-project="hamresan"]');
      await project.evaluate((row) => row.scrollIntoView());
      await expect(page.locator('nav a[href="#projects"]')).toHaveAttribute(
        "aria-current",
        "location",
      );
      await page.locator(".language").click();
      await expect(page.locator("html")).toHaveAttribute("lang", source);
      await expect(page).toHaveURL("/" + source + "#project-hamresan");
      await expect(project.locator("summary")).toBeInViewport();
      await expect(page.locator("#contact")).not.toBeInViewport();
    },
  );

  test(
    source +
      " keeps the expanded introduction open at the translated paragraph",
    async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/" + source);
      await page.locator(".bio summary").click();
      const paragraph = page.locator("#intro-3");
      await paragraph.evaluate((p) => p.scrollIntoView());
      await page.locator(".language").click();
      await expect(page).toHaveURL("/" + target + "#intro-3");
      await expect(page.locator(".bio details")).toHaveAttribute("open", "");
      await expect(paragraph).toBeInViewport();
    },
  );

  test(
    source +
      " keeps an open project at its translated notes with motion enabled",
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/" + source + "#project-hamresan");
      const row = page.locator("#project-hamresan");
      await row.locator("summary").click();
      const paragraph = row.locator("p").first();
      // Stop just above the paragraph, within the opening animation’s travel.
      await paragraph.evaluate((p) => {
        p.scrollIntoView({ behavior: "instant" });
        window.scrollBy({ top: -3, behavior: "instant" });
      });
      await page.locator(".language").click();
      await expect(page).toHaveURL("/" + target + "#project-hamresan-note-1");
      await expect(row.locator("details")).toHaveAttribute("open", "");
      await expect(paragraph).toBeInViewport();
    },
  );
}
