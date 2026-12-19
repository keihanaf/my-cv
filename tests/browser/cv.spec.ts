import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { cvDataEn } from "@/lib/infrastructure/data/cv-data-en";
import { cvDataFa } from "@/lib/infrastructure/data/cv-data-fa";
import { codeFiles } from "@/lib/infrastructure/data/code-samples";

for (const [locale, data] of [
  ["en", cvDataEn],
  ["fa", cvDataFa],
] as const) {
  test(
    locale + " has the full CV without client-side JavaScript",
    async ({ browser }) => {
      const page = await browser.newPage({ javaScriptEnabled: false });
      await page.goto("/" + locale);
      await expect(page.locator("html")).toHaveAttribute(
        "dir",
        locale === "fa" ? "rtl" : "ltr",
      );
      await expect(page.locator("html")).toHaveAttribute("lang", locale);
      await expect(page.locator("h1")).toHaveText(data.profile.name);
      await expect(page.locator(".role")).toHaveText(data.profile.title);
      await page.locator(".bio summary").click();
      await expect(page.locator(".bio p")).toHaveText(
        data.profile.about.split(/\n\s*\n/),
      );
      await expect(page.locator(".experience h3")).toHaveText(
        data.experiences.map((e) => e.company),
      );
      await expect(page.locator("#job-eateasily .tenure")).toHaveText(
        locale === "fa"
          ? /^[۰-۹]+ (ماه|سال)( و [۰-۹]+ ماه)?$/
          : /^[0-9]+ (months?|years?)( and [0-9]+ months?)?$/,
      );
      await expect(page.locator("#job-treata .tenure")).toHaveText(
        locale === "fa" ? "۱ سال و ۱۱ ماه" : "1 year and 11 months",
      );
      await expect(page.locator(".projects .project-title")).toHaveText(
        data.projects.map((p) => p.title),
      );
      await expect(page.locator("#skills dd")).toHaveText(
        data.skills.map((group) => group.items.join(", ")),
      );
      for (const item of data.education)
        await expect(page.locator("#education")).toContainText(
          item.institution,
        );
      await expect(page.locator('a[href^="tel:"]')).toHaveAttribute(
        "href",
        "tel:" + data.contact.phone,
      );
      await page.close();
    },
  );

  test(
    locale + " has no page overflow or serious accessibility violations",
    async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto("/" + locale, { waitUntil: "networkidle" });
      await page
        .locator(".stamp-front img")
        .evaluate((image: HTMLImageElement) => image.decode());
      for (const width of [320, 360, 390, 430, 650, 768, 901, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, String(width)).toBeLessThanOrEqual(0);
      }
      await page.locator("#code").scrollIntoViewIfNeeded();
      await expect(page.locator(".hljs-keyword").first()).toBeVisible();
      for (const dark of [false, true]) {
        if (dark) {
          await page.setViewportSize({ width: 390, height: 844 });
          await page.locator(".theme-toggle").click();
          await expect(page.locator("html")).toHaveClass(/dark/);
        }
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(
          violations
            .filter((v) => ["critical", "serious"].includes(v.impact ?? ""))
            .map((v) => [
              v.id,
              v.nodes.map((node) => [node.target, node.failureSummary]),
            ]),
        ).toEqual([]);
      }
      expect(errors).toEqual([]);
    },
  );
}

test("mobile navigation, locale, anchors and theme persist", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await expect(page.locator("#sections")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.locator("#sections")).toBeHidden();
  await menu.click();
  await page.locator('nav a[href="#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects-title")).toBeInViewport();
  await page.locator(".theme-toggle").click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.locator(".language").click();
  await expect(page).toHaveURL(/\/fa#projects$/);
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.locator(".contact-button").click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.locator(".back").click();
  await expect(page.locator("#top")).toBeInViewport();
  await page.locator(".theme-toggle").click();
  await expect(page.locator("html")).toHaveClass(/light/);
});

test("code switching, highlighting and clipboard work in RTL", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/fa#code");
  const editor = page.locator(".editor");
  await expect(editor).toHaveCSS("direction", "ltr");
  for (const [index, file] of codeFiles.entries()) {
    await editor.locator("select").selectOption(String(index));
    await expect(editor.locator("code")).toHaveText(file.code);
    await editor.locator(".copy").click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      file.code,
    );
  }
});

test("unsupported language is rejected and root negotiates the locale", async ({
  request,
}) => {
  expect((await request.get("/de")).status()).toBe(404);
  const root = await request.get("/", {
    headers: { "accept-language": "fa-IR,fa;q=0.9" },
  });
  expect(new URL(root.url()).pathname).toBe("/fa");
});

test("canonical and language links always use the public origin", async ({
  request,
}) => {
  for (const locale of ["en", "fa"]) {
    const response = await request.get("/" + locale);
    const origin = "https://my-cv-rouge.vercel.app";
    expect(response.headers().link ?? "").not.toContain("127.0.0.1");
    const html = await response.text();
    expect(html).toContain(
      'rel="canonical" href="' + origin + "/" + locale + '"',
    );
    for (const lang of ["en", "fa"]) {
      expect(html).toContain(
        'hrefLang="' + lang + '" href="' + origin + "/" + lang + '"',
      );
    }
  }
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "sitemap.xml",
  );
  expect(await (await request.get("/sitemap.xml")).text()).toContain(
    "https://my-cv-rouge.vercel.app/fa",
  );
});

for (const locale of ["en", "fa"]) {
  test(
    locale + " signed portrait and project index work by keyboard",
    async ({ page }) => {
      await page.goto("/" + locale);
      const turn = page.locator(".portrait button");
      await expect(turn).toHaveAttribute("aria-pressed", "false");
      await turn.focus();
      await page.keyboard.press("Enter");
      await expect(turn).toHaveAttribute("aria-pressed", "true");
      await page.keyboard.press("Space");
      await expect(turn).toHaveAttribute("aria-pressed", "false");
      const rows = page.locator("#projects details");
      await expect(rows.first()).toHaveAttribute("open", "");
      const second = rows.nth(1);
      await second.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(second.locator("p").first()).toBeVisible();
      const destinations = cvDataEn.projects.flatMap((project) =>
        project.type === "main" && project.url ? [project.url] : [],
      );
      const links = page.locator("#projects .external");
      await expect(links).toHaveCount(destinations.length);
      for (const [i, url] of destinations.entries()) {
        await expect(links.nth(i)).toHaveAttribute("href", url);
      }
      await page.keyboard.press("Space");
      await expect(second.locator("p").first()).toBeHidden();
    },
  );
}

test("expanded project descriptions fit and the last section follows the requested anchor", async ({
  page,
}) => {
  for (const locale of ["fa", "en"]) {
    await page.goto("/" + locale);
    const rows = page.locator("#projects details");
    for (const row of await rows.all()) {
      if (!(await row.evaluate((item) => (item as HTMLDetailsElement).open))) {
        await row.locator(".project-art").click();
      }
      await expect(row.locator("p").first()).toBeVisible();
    }
    for (const width of [320, 360, 390, 430, 720, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const fits = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth <= window.innerWidth &&
          [
            ...document.querySelectorAll(
              "#projects p, .project-context, .project-title, .project-access, .project-owner, .skills dd, .entry-heading",
            ),
          ].every((element) => {
            const rect = element.getBoundingClientRect();
            return rect.left >= 0 && rect.right <= window.innerWidth;
          })
        );
      });
      expect(fits, locale + " at " + width).toBe(true);
    }
    for (const id of ["education", "contact", "experience"]) {
      const link = page.locator('nav a[href="#' + id + '"]');
      await link.click();
      await expect(link).toHaveAttribute("aria-current", "location");
    }
    await page.reload();
    await page.emulateMedia({ media: "print" });
    await expect(rows.last().locator("p").first()).toBeVisible();
    await expect(page.locator(".bio details p").first()).toBeVisible();
    await page.emulateMedia({ media: "screen" });
  }
});

test("the public CV has no private endpoints", async ({ request }) => {
  for (const path of [
    "/admin/login",
    "/admin/dashboard",
    "/api/auth/check",
    "/api/stats",
  ]) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(
      404,
    );
  }
  for (const path of ["/api/auth/login", "/api/auth/logout", "/api/track"]) {
    expect((await request.post(path, { maxRedirects: 0 })).status(), path).toBe(
      404,
    );
  }
});

test("reading the CV sends no data and loads the portrait only once", async ({
  page,
  baseURL,
}) => {
  const unexpected: string[] = [];
  let portraits = 0;
  page.on("request", (request) => {
    const url = new URL(request.url());
    if (url.protocol === "data:") return;
    if (
      url.origin !== baseURL ||
      request.method() !== "GET" ||
      url.pathname.startsWith("/api/")
    ) {
      unexpected.push(request.method() + " " + url.pathname);
    }
    if (
      url.pathname === "/profile.jpg" ||
      url.searchParams.get("url") === "/profile.jpg"
    )
      portraits++;
  });
  await page.goto("/fa", { waitUntil: "networkidle" });
  await page.locator(".turn-stamp").click();
  await page.locator("#projects summary").nth(1).click();
  await page.locator(".contact-button").click();
  await expect(page.locator("#contact")).toBeInViewport();
  await page.locator(".back").click();
  await expect(page.locator(".portrait")).toBeInViewport();
  expect(unexpected).toEqual([]);
  expect(portraits).toBe(1);
});
