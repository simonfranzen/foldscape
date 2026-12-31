"use client";

import { I18nProvider } from "../context";
import { it as a } from "../atlas.it";
import { it as s } from "../stories.it";
import { applications } from "../applications.it";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="it" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
