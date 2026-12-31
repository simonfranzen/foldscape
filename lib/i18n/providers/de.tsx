"use client";

import { I18nProvider } from "../context";
import { de as a } from "../atlas.de";
import { de as s } from "../stories.de";
import { applications } from "../applications.de";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="de" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
