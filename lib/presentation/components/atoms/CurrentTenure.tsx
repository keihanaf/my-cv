"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/routing";
import { formatTenure, monthsSince, type Month } from "@/lib/domain/tenure";

function subscribe(refresh: () => void) {
  document.addEventListener("visibilitychange", refresh);
  return () => document.removeEventListener("visibilitychange", refresh);
}

// Hydrate with the prerendered duration, then update when the tab becomes visible.
export function CurrentTenure({
  start,
  initialMonths,
  locale,
}: {
  start: Month;
  initialMonths: number;
  locale: Locale;
}) {
  const months = useSyncExternalStore(
    subscribe,
    () => monthsSince(start, new Date()),
    () => initialMonths,
  );
  return formatTenure(months, locale);
}
