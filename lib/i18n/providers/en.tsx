"use client";

import { I18nProvider } from "../context";
import { en as a } from "../atlas.en";
import { en as s } from "../stories.en";
import { applications } from "../applications.en";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="en" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
