import assert from "node:assert/strict";
import { test } from "node:test";
import en from "../messages/en.json" with { type: "json" };
import fa from "../messages/fa.json" with { type: "json" };
import { codeFiles } from "../lib/infrastructure/data/code-samples.ts";
import { monthsSince, formatTenure } from "../lib/domain/tenure.ts";
import { mainProjects } from "../lib/infrastructure/data/projects.ts";
import { skills } from "../lib/infrastructure/data/skills.ts";

function messageKeys(tree) {
  return Object.entries(tree)
    .flatMap(([key, value]) => {
      if (typeof value !== "string")
        return messageKeys(value).map((child) => key + "." + child);
      assert.ok(value.trim().length > 0, "Empty message " + key);
      return key;
    })
    .sort();
}

test("localized UI dictionaries have identical nonempty keys", () => {
  assert.deepEqual(messageKeys(en), messageKeys(fa));
});

test("all code samples are selectable and include code", () => {
  assert.equal(
    new Set(codeFiles.map((file) => file.path)).size,
    codeFiles.length,
  );
  for (const file of codeFiles) {
    assert.ok(file.code.trim().length && file.name && file.description);
    assert.equal(file.language, "typescript");
  }
});

test("employment counts both the first and current calendar months in Tehran", () => {
  const start = { year: 2026, month: 9 };
  assert.equal(monthsSince(start, new Date("2026-08-20T12:00Z")), 0);
  assert.equal(monthsSince(start, new Date("2026-09-30T20:29Z")), 1);
  assert.equal(monthsSince(start, new Date("2026-09-30T20:30Z")), 2);
  assert.equal(monthsSince(start, new Date("2026-12-19T12:00Z")), 4);
  assert.equal(monthsSince(start, new Date("2027-10-19T12:00Z")), 14);
  assert.equal(formatTenure(0, "fa"), "");
  assert.equal(formatTenure(3, "fa"), "۳ ماه");
  assert.equal(formatTenure(23, "fa"), "۱ سال و ۱۱ ماه");
  assert.equal(formatTenure(23, "en"), "1 year and 11 months");
  assert.equal(formatTenure(12, "en"), "1 year");
  assert.equal(formatTenure(13, "en"), "1 year and 1 month");
  assert.equal(formatTenure(26, "fa"), "۲ سال و ۲ ماه");
});

test("project identities and public destinations match in both languages", () => {
  const english = mainProjects("en");
  const persian = mainProjects("fa");
  assert.equal(new Set(english.map((p) => p.id)).size, english.length);
  for (const [index, project] of english.entries()) {
    const { title, description, ...shared } = project;
    const {
      title: faTitle,
      description: faDescription,
      ...faShared
    } = persian[index];
    assert.deepEqual(shared, faShared);
    assert.ok(title && description && faTitle && faDescription);
    assert.notEqual(title, faTitle);
    assert.notEqual(description, faDescription);
  }
  assert.deepEqual(
    english.filter((p) => p.url).map((p) => p.url),
    [
      "https://eateasily.net/",
      "https://app.intelio.ir",
      "https://github.com/keihanaf/phone",
      "https://kartina-watch.ir",
    ],
  );
});

test("skill groups use translated headings and distinct technical names", () => {
  assert.deepEqual(
    skills.map((s) => s.category).sort(),
    Object.keys(en.cv.categories).sort(),
  );
  const names = skills.flatMap((s) => s.items);
  assert.equal(names.length, new Set(names).size);
});
