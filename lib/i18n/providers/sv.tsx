"use client";

import { I18nProvider } from "../context";
import { sv as a } from "../atlas.sv";
import { sv as s } from "../stories.sv";
import { applications } from "../applications.sv";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="sv" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
