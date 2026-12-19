import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fa"],
  defaultLocale: "en",
  // The static layout already emits canonical, production-origin alternates.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];
