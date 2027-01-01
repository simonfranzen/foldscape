import type { Metadata, Viewport } from "next";
import "../fonts.css";
import "../globals.css";
import { Nav } from "@/components/Nav";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import { Footer } from "@/components/Footer";
import { palette } from "@/lib/visual/palette";
import { TITLE_SUFFIX, languageAlternates } from "@/lib/og/metadata";
import { JsonLd, siteJsonLd } from "@/lib/seo/jsonld";
import { ATLAS } from "@/lib/i18n/atlas";
import { LOCALISED_DESCRIPTIONS } from "@/lib/seo/descriptions.localised";
import { MESSAGES } from "@/lib/i18n/messages";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/lib/i18n/types";
import { localePath, resolveLocale, type LocaleParams } from "@/lib/i18n/paths";

// Text fonts of the first screen; the other subsets load when a page needs them.
const PRELOADED_FONTS = [
  "inter-latin",
  "jetbrains-mono-latin",
  "cormorant-garamond-latin",
  "cormorant-garamond-italic-latin",
  "KaTeX_Main-Regular",
  "KaTeX_Math-Italic",
];

const SITE_URL = "https://foldscape.zauberware.com";
const SITE_TITLE = "Foldscape · an atlas of mathematical curiosities";
const SITE_DESCRIPTION =
  "An interactive atlas of mathematical curiosities: fractals, chaos, logic and computation. Explore the Mandelbrot set, Conway's Game of Life, Lorenz and Fourier.";

// Home-page search copy per locale.
function siteCopy(locale: Locale): { title: string; description: string } {
  if (locale === DEFAULT_LOCALE) return { title: SITE_TITLE, description: SITE_DESCRIPTION };
  const { pretitle } = ATLAS[locale].landing;
  const tagline = pretitle.replace(/^Foldscape:\s*/, "");
  return {
    title: `Foldscape · ${tagline}`,
    description: LOCALISED_DESCRIPTIONS[locale].home,
  };
}

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { title, description } = siteCopy(locale);
  const url = localePath(locale, "/");
  return {
    title: { default: title, template: `%s${TITLE_SUFFIX}` },
    description,
    metadataBase: new URL(SITE_URL),
    applicationName: "Foldscape",
    authors: [{ name: "Simon Franzen", url: "https://www.zauberware.com" }],
    creator: "Simon Franzen",
    publisher: "zauberware",
    alternates: { canonical: url, languages: languageAlternates("/") },
    // Renders <meta name="google-site-verification"> for Search Console ownership.
    verification: { google: "THoemAetESahjTsaEFj9W4_CKl8D3wBPM-FBLGssUgA" },
    openGraph: { type: "website", url, siteName: "Foldscape", title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Only the eight known locales exist; anything else under /[locale] is a 404
// instead of an on-demand render of an unknown language.
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: palette.canvas.bg,
};

export default async function RootLayout({
  children,
  params,
}: { children: React.ReactNode } & LocaleParams) {
  const locale = await resolveLocale(params);
  return (
    <html lang={locale}>
      <head>
        {/* KaTeX needs the preload most: the browser only discovers those two
            fonts after hydration, too late to avoid a visible swap. */}
        {PRELOADED_FONTS.map((name) => (
          <link
            key={name}
            rel="preload"
            href={`/fonts/${name}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
        <JsonLd data={siteJsonLd()} />
      </head>
      <body className="noise overflow-x-hidden bg-ink-950 text-ink-100 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-signal-violet focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest2 focus:text-ink-950"
        >
          {MESSAGES[locale].nav.skipToMain}
        </a>
        {/* No Suspense boundary here: the locale chunk loads lazily, and with a
            boundary the prerendered text would sit in a hidden block until a
            script moves it into place. */}
        <LocaleProvider locale={locale}>
          <Nav />
          <div id="main">{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
