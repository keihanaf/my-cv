import "server-only";
import type { Locale } from "@/i18n/routing";
import type { CVData } from "@/lib/domain/models/Profile";
import { cvDataEn } from "./data/cv-data-en";
import { cvDataFa } from "./data/cv-data-fa";

const profiles: Record<Locale, CVData> = { en: cvDataEn, fa: cvDataFa };

export function getCV(locale: Locale) {
  return profiles[locale];
}
