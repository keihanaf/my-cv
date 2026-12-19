"use client";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider as MaterialThemeProvider } from "@mui/material/styles";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import { prefixer } from "stylis";
import { useMemo, type ReactNode } from "react";
import { createAppTheme } from "../theme/theme";

export function ThemeProvider({
  children,
  direction,
}: {
  children: ReactNode;
  direction: "ltr" | "rtl";
}) {
  const theme = useMemo(() => createAppTheme(direction), [direction]);
  const rtl = direction === "rtl";
  return (
    <AppRouterCacheProvider
      options={{
        enableCssLayer: true,
        key: rtl ? "mui-rtl" : "mui",
        stylisPlugins: rtl ? [prefixer, rtlPlugin] : undefined,
      }}
    >
      <MaterialThemeProvider
        theme={theme}
        modeStorageKey="theme-mode"
        defaultMode="light"
        disableTransitionOnChange
      >
        {children}
      </MaterialThemeProvider>
    </AppRouterCacheProvider>
  );
}
