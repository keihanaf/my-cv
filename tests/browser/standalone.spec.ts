import { expect, test } from "@playwright/test";
import { cvDataEn } from "@/lib/infrastructure/data/cv-data-en";
import { siteOrigin } from "@/lib/site";

test.use({ javaScriptEnabled: false });

test("standalone CV preserves employment, education and public links without scripts", async ({
  page,
}) => {
  // The standalone template uses a web font. Content checks also work offline.
  await page.route("https://fonts.googleapis.com/**", (route) =>
    route.fulfill({ contentType: "text/css", body: "" }),
  );
  await page.goto("/cv/keihan-jafari-cv.html");
  await expect(page.locator("h1")).toHaveText(cvDataEn.profile.name);
  await expect(page.locator(".title")).toHaveText(cvDataEn.profile.title);
  const onlineCV = page.getByRole("banner").getByRole("link", {
    name: /Online CV/,
  });
  await expect(onlineCV).toBeVisible();
  await expect(onlineCV).toHaveAttribute("href", siteOrigin + "/");
  const jobs = page.locator(".experience-item");
  await expect(jobs.locator(".experience-position")).toHaveText(
    cvDataEn.experiences.map((job) => job.position),
  );
  await expect(jobs.locator(".current-badge")).toHaveCount(1);
  await expect(jobs.first().locator("h4")).toContainText("EatEasily");
  await expect(jobs.first().locator(".current-badge")).toHaveText("Current");
  await expect(jobs.last().locator("h4")).toHaveText("Galaxy Community");
  await expect(jobs.last().locator(".duration")).toHaveText("4 months");
  await expect(jobs.nth(1).locator(".duration")).toHaveText(
    "1 year and 11 months",
  );
  await expect(jobs.nth(2)).not.toContainText("Rancher");

  const projects = page.locator(".project-item");
  const links = await projects
    .locator("a")
    .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href")));
  const publicUrls = cvDataEn.projects.flatMap((project) =>
    project.url ? [project.url] : [],
  );
  expect(links.sort()).toEqual(publicUrls.sort());
  const privateRows = projects.filter({ hasNot: page.locator("a") });
  await expect(privateRows).toHaveCount(
    cvDataEn.projects.filter((project) => !project.url).length,
  );
  await expect(
    privateRows.filter({ hasNotText: "Link withheld for confidentiality." }),
  ).toHaveCount(0);

  const degrees = page.locator(".education-item");
  await expect(degrees.locator(".institution")).toHaveText(
    cvDataEn.education.map((education) => education.institution),
  );
  await expect(degrees.first()).toContainText("Computer Systems Architecture");
  await expect(degrees.first()).toContainText("In Progress");
  await expect(degrees.last()).toContainText("Computer Software Engineering");
  await expect(degrees.last()).toContainText("Graduated March 2026");
  await page.emulateMedia({ media: "print" });
  await expect(onlineCV).toBeVisible();
  await expect(onlineCV).toContainText(new URL(siteOrigin).hostname);
  await expect(degrees.last()).toBeVisible();
});
