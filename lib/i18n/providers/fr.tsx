"use client";

import { I18nProvider } from "../context";
import { fr as a } from "../atlas.fr";
import { fr as s } from "../stories.fr";
import { applications } from "../applications.fr";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="fr" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
