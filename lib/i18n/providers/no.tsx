"use client";

import { I18nProvider } from "../context";
import { no as a } from "../atlas.no";
import { no as s } from "../stories.no";
import { applications } from "../applications.no";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="no" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
