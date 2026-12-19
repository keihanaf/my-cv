import type { Metadata } from "next";
import { languages, siteOrigin } from "@/lib/site";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { routing } from "@/i18n/routing";
import { resolveLocale } from "@/i18n/locale";
import { getCV } from "@/lib/infrastructure/get-cv";
import { ThemeProvider } from "@/lib/presentation/providers/ThemeProvider";
import { lalezar, manrope, newsreader, vazirmatn } from "../fonts";
import "../globals.css";
import "./cv.css";
import "./masthead.css";
import "./cover.css";
import "./postage.css";
import "./motion.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const { profile } = getCV(locale);
  const title = profile.name + " - " + profile.title;
  const description = profile.about.split("\n")[0];
  return {
    metadataBase: new URL(siteOrigin),
    title,
    description,
    alternates: {
      canonical: "/" + locale,
      languages,
    },
    openGraph: {
      title,
      description,
      type: "profile",
      url: "/" + locale,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      images: [{ url: profile.image, alt: profile.name }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = resolveLocale((await params).locale);
  const direction = locale === "fa" ? "rtl" : "ltr";
  const displayFont =
    locale === "fa"
      ? vazirmatn.variable + " " + lalezar.variable
      : newsreader.variable;

  return (
    <html
      lang={locale}
      dir={direction}
      suppressHydrationWarning
      className={manrope.variable + " " + displayFont}
    >
      <body>
        <InitColorSchemeScript
          attribute="class"
          defaultMode="light"
          modeStorageKey="theme-mode"
        />
        <ThemeProvider direction={direction}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
