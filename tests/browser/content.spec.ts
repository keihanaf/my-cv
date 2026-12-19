import { expect, test } from "@playwright/test";
import { cvDataFa } from "@/lib/infrastructure/data/cv-data-fa";
import { cvDataEn } from "@/lib/infrastructure/data/cv-data-en";
import en from "@/messages/en.json" with { type: "json" };
import fa from "@/messages/fa.json" with { type: "json" };

for (const [locale, data, labels] of [
  ["fa", cvDataFa, fa.cv],
  ["en", cvDataEn, en.cv],
] as const) {
  test(
    locale + " identifies the current employer and distinguishes both degrees",
    async ({ page }) => {
      await page.clock.setFixedTime(new Date("2026-12-19T12:00Z"));
      await page.goto("/" + locale);
      const currentJob = page.locator(".experience li:has(.current)");
      await expect(currentJob).toHaveCount(1);
      await expect(currentJob.locator("h3")).toHaveText(
        labels.owners.eateasily,
      );
      await expect(currentJob.locator(".tenure")).toHaveText(
        locale === "fa" ? "۴ ماه" : "4 months",
      );
      await expect(currentJob.locator(".position")).toContainText(
        data.experiences[0].position,
      );
      const treata = page.locator("#job-treata");
      await expect(treata.locator(".position")).toHaveText(
        locale === "fa"
          ? "تک‌لید فرانت‌اند و مهندس فرانت‌اند"
          : "Frontend Tech Lead & Frontend Engineer",
      );
      await expect(treata.locator(".tenure")).toHaveText(
        locale === "fa" ? "۱ سال و ۱۱ ماه" : "1 year and 11 months",
      );
      for (const skill of ["Rancher", "Kubernetes", "Agile", "Scrum"]) {
        await expect(treata).toContainText(skill);
        await expect(page.locator("#skills")).toContainText(skill);
      }
      await expect(page.locator("#job-banico")).not.toContainText("Rancher");
      await expect(page.locator("#job-banico .tenure")).toHaveText(
        locale === "fa" ? "۳ ماه" : "3 months",
      );

      const galaxy = page.locator("#job-galaxy");
      await expect(galaxy.locator("h3")).toHaveText(
        locale === "fa" ? "گلکسی کامیونیتی" : "Galaxy Community",
      );
      await expect(galaxy.locator(".tenure")).toHaveText(
        locale === "fa" ? "۴ ماه" : "4 months",
      );
      await expect(galaxy).toContainText("FiveM NUI");
      await expect(galaxy).toContainText("React");

      await page.clock.setFixedTime(new Date("2027-01-02T12:00Z"));
      await page.evaluate(() =>
        document.dispatchEvent(new Event("visibilitychange")),
      );
      await expect(currentJob.locator(".tenure")).toHaveText(
        locale === "fa" ? "۵ ماه" : "5 months",
      );
      const education = page.locator("#education article");
      await expect(education.locator(".position")).toHaveText(
        data.education.map((degree) => degree.major),
      );
      await expect(education.first()).toContainText(
        locale === "fa" ? "دانشجوی فعلی" : "In progress",
      );
      await expect(education.last()).toContainText(
        locale === "fa" ? "اسفند ۱۴۰۴" : "March 2026",
      );
    },
  );

  test(
    locale + " marks project ownership and renders only public links",
    async ({ page }) => {
      await page.goto("/" + locale + "#projects");
      const rows = page.locator("#projects li");
      const personal = rows.filter({
        has: page.locator('[data-owner="personal"]'),
      });
      await expect(personal.locator(".project-access")).toHaveText(
        labels.confidential,
      );
      await expect(personal.locator("details[open] p:not(.stack)")).toHaveCount(
        2,
      );
      await expect(personal.locator("a")).toHaveCount(0);
      const work = rows.filter({
        has: page.locator('[data-owner="eateasily"]'),
      });
      await expect(work).toHaveCount(8);
      await expect(work.locator("a")).toHaveCount(1);
      await expect(work.locator("a")).toHaveAttribute(
        "href",
        "https://eateasily.net/",
      );
      await expect(
        page.locator('[data-project="eateasily-crm"] .project-owner'),
      ).toHaveText(labels.owners.eateasily);
      const treata = rows.filter({
        has: page.locator('[data-owner="treata"]'),
      });
      await expect(treata).toHaveCount(4);
      await expect(treata.locator(".project-owner")).toHaveText(
        Array(4).fill(labels.owners.treata),
      );
      await expect(treata.locator("a")).toHaveCount(1);
      await expect(treata.locator("a")).toHaveAttribute(
        "href",
        "https://app.intelio.ir",
      );
      const restricted = rows.filter({ hasNot: page.locator("a") });
      await expect(restricted).toHaveCount(12);
      await expect(restricted.locator(".project-access")).toHaveText(
        Array(12).fill(labels.confidential),
      );
      await expect(
        page.locator('[data-project="11"] .project-access'),
      ).toHaveText(labels.confidential);
      await expect(
        page.locator(".projects li:has(a) .project-access"),
      ).toHaveCount(0);
      await expect(rows).toHaveCount(16);
    },
  );

  test(
    locale + " links the Galaxy phone to its source code",
    async ({ page }) => {
      await page.goto("/" + locale + "#project-galaxy-phone");
      const phone = page.locator("#projects #project-galaxy-phone");
      await expect(phone).toBeInViewport();
      await expect(phone.locator(".project-owner")).toHaveText(
        labels.owners.galaxy,
      );
      await expect(phone.locator(".project-title")).toHaveText(
        locale === "fa" ? "گوشی درون‌بازی گلکسی" : "Galaxy In-Game Phone",
      );
      await expect(phone.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
        "href",
        "https://github.com/keihanaf/phone",
      );
      await phone.locator("summary").click();
      await expect(phone.locator("p:not(.stack)")).toContainText(
        locale === "fa" ? "اعلان" : "notifications",
      );
      await expect(phone.locator(".stack")).toHaveText(
        "React / FiveM NUI / Lua / JavaScript",
      );
    },
  );
}

test("the Persian cover keeps its layout while the display font loads", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let releaseFont!: () => void;
  const pending = new Promise<void>((resolve) => {
    releaseFont = resolve;
  });
  await page.route(/lalezar.*\.woff2$/, async (route) => {
    await pending;
    await route.continue();
  });
  const requested = page.waitForRequest(/lalezar.*\.woff2$/);
  await page.goto("/fa", { waitUntil: "domcontentloaded" });
  await requested;
  const layout = () =>
    page.locator(".cover h1 span, .role").evaluateAll((parts) =>
      parts.map((part) => {
        const { x, y, width, height } = part.getBoundingClientRect();
        return [x, y, width, height];
      }),
    );
  const before = await layout();
  releaseFont();
  await page.evaluate(() => document.fonts.ready);
  expect(await layout()).toEqual(before);
});
