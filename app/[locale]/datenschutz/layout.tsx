import type { Metadata } from "next";
import { staticPageMetadata } from "@/lib/seo/staticPages";
import { resolveLocale, type LocaleParams } from "@/lib/i18n/paths";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return staticPageMetadata("datenschutz", await resolveLocale(params));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
