import localFont from "next/font/local";

export const manrope = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

export const newsreader = localFont({
  src: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2",
  weight: "200 800",
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
  preload: false,
});

export const vazirmatn = localFont({
  src: "../node_modules/@fontsource-variable/vazirmatn/files/vazirmatn-arabic-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-vazirmatn",
  display: "swap",
  preload: false,
});

export const lalezar = localFont({
  src: "../node_modules/@fontsource/lalezar/files/lalezar-arabic-400-normal.woff2",
  weight: "400",
  variable: "--font-lalezar",
  display: "swap",
  preload: false,
});
