"use client";

import LanguageRounded from "@mui/icons-material/LanguageRounded";
import type { Locale } from "@/i18n/routing";

// A fragment records the last link followed, even after the reader scrolls away.
// Measure only on activation. Stable IDs work across different line lengths.
function readingAnchor(link: HTMLAnchorElement) {
  const header = link.closest("header");
  if (!header || window.scrollY <= 0) return "";

  // The final sections can share a scroll position on tall screens.
  const root = document.documentElement;
  if (root.scrollHeight - window.innerHeight - window.scrollY <= 2) {
    const active = header.querySelector<HTMLAnchorElement>(
      'a[aria-current="location"]',
    );
    return active?.hash === "#education" ? "education" : "contact";
  }

  // The opening animation moves a paragraph by 3px. Include the small gap
  // above the first line so a switch during that movement keeps it open.
  const edge = header.getBoundingClientRect().bottom + 8;
  const anchors = document.querySelectorAll<HTMLElement>(
    "main > section, .entries > li[id], .skills > div[id], main details[open] p[id], footer#contact",
  );
  const current = Array.from(anchors).findLast(
    (item) => item.getBoundingClientRect().top <= edge,
  );
  return current && current.id !== "about" ? current.id : "";
}

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const target = locale === "fa" ? "en" : "fa";
  return (
    <a
      className="language"
      href={"/" + target}
      hrefLang={target}
      lang={target}
      onClick={(event) => {
        event.currentTarget.hash = readingAnchor(event.currentTarget);
      }}
    >
      <LanguageRounded />
      {target === "fa" ? "فارسی" : "English"}
    </a>
  );
}
