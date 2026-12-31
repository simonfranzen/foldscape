"use client";

import dynamic from "next/dynamic";
import type { Locale } from "./types";

// One chunk per locale. The import paths must stay literal for the bundler to
// split them. Pages are still prerendered with their full text.
const PROVIDERS = {
  en: dynamic(() => import("./providers/en")),
  de: dynamic(() => import("./providers/de")),
  es: dynamic(() => import("./providers/es")),
  fr: dynamic(() => import("./providers/fr")),
  it: dynamic(() => import("./providers/it")),
  pt: dynamic(() => import("./providers/pt")),
  sv: dynamic(() => import("./providers/sv")),
  no: dynamic(() => import("./providers/no")),
} satisfies Record<Locale, React.ComponentType<{ children: React.ReactNode }>>;

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const Provider = PROVIDERS[locale];
  return <Provider>{children}</Provider>;
}
