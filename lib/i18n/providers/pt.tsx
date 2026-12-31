"use client";

import { I18nProvider } from "../context";
import { pt as a } from "../atlas.pt";
import { pt as s } from "../stories.pt";
import { applications } from "../applications.pt";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="pt" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
