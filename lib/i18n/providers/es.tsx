"use client";

import { I18nProvider } from "../context";
import { es as a } from "../atlas.es";
import { es as s } from "../stories.es";
import { applications } from "../applications.es";

const dictionary = { a, s, applications };

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider locale="es" dictionary={dictionary}>
      {children}
    </I18nProvider>
  );
}
