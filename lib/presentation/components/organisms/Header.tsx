import { ReadingPlane } from "../atoms/ReadingPlane";
import { Signature } from "../atoms/Signature";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { LanguageSwitcher } from "../molecules/LanguageSwitcher";
import { ThemeToggle } from "../molecules/ThemeToggle";
import { Navigation } from "../molecules/Navigation";

export async function Header({
  name,
  locale,
}: {
  name: string;
  locale: Locale;
}) {
  const t = await getTranslations("cv");
  const items = (
    [
      "about",
      "experience",
      "projects",
      "skills",
      "code",
      "education",
      "contact",
    ] as const
  ).map((id) => ({ id, label: t(id) }));

  return (
    <header className="masthead">
      <a href="#about" className="skip">
        {t("skip")}
      </a>
      <a href="#top" className="monogram" aria-label={name}>
        <Signature />
      </a>
      <Navigation items={items} label={t("nav")} menu={t("menu")} />
      <div className="tools">
        <LanguageSwitcher locale={locale} />
        <ThemeToggle label={t("theme")} />
      </div>
      <ReadingPlane />
    </header>
  );
}
