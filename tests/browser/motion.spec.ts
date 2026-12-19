import { expect, test } from "@playwright/test";

for (const [locale, width] of [
  ["fa", 390],
  ["en", 1440],
] as const) {
  test(
    locale + " follows the contact link and signs off with a finite flight",
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width, height: 844 });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/" + locale, { waitUntil: "networkidle" });
      const flight = page.locator(".mail-flight");
      const plane = flight.locator("svg");
      await expect(flight).toBeHidden();
      await expect(flight).toHaveCSS("pointer-events", "none");

      await page.locator(".contact-button").click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(plane).toHaveCSS("offset-path", /^path\(/);
      await expect(plane).toHaveCSS("opacity", "1");
      // On a long CV smooth scrolling can outlast the first flight. The
      // return path starts at the signature, below the top edge of its row.
      await expect(page.locator(".sign-off > svg")).toBeInViewport({
        ratio: 1,
      });
      await expect(flight).toBeHidden();

      await page.locator(".back").press("Enter");
      await expect(page).toHaveURL(/#top$/);
      await expect(flight).toHaveAttribute("data-returning", "true");
      await expect(plane).toHaveCSS("opacity", "1");
      await page.keyboard.press("Escape");
      await expect(flight).toBeHidden();
      await expect(page.locator(".portrait")).toBeInViewport();
      await expect
        .poll(() =>
          flight.evaluate((el) => el.getAnimations({ subtree: true }).length),
        )
        .toBe(0);
      expect(errors).toEqual([]);
    },
  );
}

test("reduced motion takes effect even during a flight", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/fa", { waitUntil: "networkidle" });
  await page.locator('nav a[href="#contact"]').click();
  await expect(page.locator(".mail-flight svg")).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".mail-flight")).toBeHidden();
  await page.locator(".back").click();
  await expect(page.locator(".turn-stamp")).toBeInViewport();
  await page.locator(".turn-stamp").click();
  await expect(page.locator(".turn-stamp")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator("#projects summary").nth(1).click();
  await page.locator(".contact-button").click();
  await expect(page.locator(".sign-off")).toBeInViewport();
  await expect
    .poll(() => page.evaluate(() => document.getAnimations().length))
    .toBe(0);
});

test("the first project's engraving stays still on entry and moves once on reopening", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    function record(event: Event) {
      if (
        event.target instanceof Element &&
        event.target.closest("#projects li:first-child .mini-print svg")
      ) {
        performance.mark("engraving");
      }
    }
    document.addEventListener("animationstart", record);
    document.addEventListener("transitionrun", record);
  });
  const strokes = () =>
    page.evaluate(() => performance.getEntriesByName("engraving").length);
  await page.goto("/en", { waitUntil: "networkidle" });
  expect(await strokes()).toBe(0);
  const row = page.locator("#projects details").first();
  const summary = row.locator("summary");
  await summary.press("Enter");
  await expect(row.locator("p").first()).toBeHidden();
  await summary.press("Enter");
  await expect(row.locator("p").first()).toBeVisible();
  await expect.poll(strokes).toBe(1);
});

for (const [locale, width] of [
  ["fa", 390],
  ["en", 1280],
] as const) {
  test(
    locale +
      " keeps the reading plane on the floating header in both directions",
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.setViewportSize({ width, height: 820 });
      await page.goto("/" + locale, { waitUntil: "networkidle" });
      const header = page.locator(".masthead");
      const rail = header.locator(".flight-window");
      const plane = rail.locator("svg g");
      const position = async () =>
        plane.evaluate((el) => {
          const box = el.getBoundingClientRect();
          return (box.x + box.width / 2) / window.innerWidth;
        });
      const move = async (fraction: number) => {
        await page.evaluate((f) => {
          window.scrollTo({
            top:
              (document.documentElement.scrollHeight - window.innerHeight) * f,
            behavior: "instant",
          });
        }, fraction);
        const target = locale === "fa" ? 1 - fraction : fraction;
        await expect
          .poll(async () => Math.abs((await position()) - target))
          .toBeLessThan(0.08);
        await expect(rail).toHaveCSS("opacity", "1");
        const bar = await header.boundingBox();
        const bounds = await plane.boundingBox();
        expect(bar?.y).toBe(0);
        expect(bounds!.y).toBeGreaterThan(0);
        expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(bar!.height + 3);
        await expect(rail).toHaveCSS("pointer-events", "none");
      };
      await expect(rail).toHaveCSS("opacity", "0");
      await move(0.21);
      await move(0.78);
      const course = rail.locator(".flight-course");
      await expect(course).not.toHaveAttribute("data-returning", "");
      await move(0.33);
      await expect(course).toHaveAttribute("data-returning", "");
      await move(0.67);
      await expect(course).not.toHaveAttribute("data-returning", "");
      if (width < 1000) {
        await page.locator(".menu-toggle").click();
        await expect(rail).toHaveCSS("opacity", "0");
        await page.keyboard.press("Escape");
        await expect(rail).toHaveCSS("opacity", "1");
      }
      await page.emulateMedia({ reducedMotion: "reduce" });
      await expect(rail).toBeHidden();
      await expect(header).toBeInViewport();
    },
  );
}
