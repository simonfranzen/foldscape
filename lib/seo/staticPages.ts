// Search-facing titles and descriptions of the pages that are not topics.

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/og/metadata";
import type { Locale } from "@/lib/i18n/types";

type StaticPage = "about" | "impressum" | "datenschutz";
type Copy = { title: string; description: string };

const COPY: Record<StaticPage, Record<Locale, Copy>> = {
  about: {
    en: {
      title: "About",
      description:
        "Who makes Foldscape and why: an atlas of mathematical curiosities curated by Simon Franzen at zauberware.",
    },
    de: {
      title: "Über Foldscape",
      description:
        "Wer Foldscape macht und warum: ein Atlas mathematischer Kuriositäten, kuratiert von Simon Franzen bei zauberware.",
    },
    es: {
      title: "Acerca de",
      description:
        "Quién hace Foldscape y por qué: un atlas de curiosidades matemáticas comisariado por Simon Franzen en zauberware.",
    },
    fr: {
      title: "À propos",
      description:
        "Qui fait Foldscape et pourquoi : un atlas de curiosités mathématiques conçu par Simon Franzen chez zauberware.",
    },
    it: {
      title: "Informazioni",
      description:
        "Chi realizza Foldscape e perché: un atlante di curiosità matematiche curato da Simon Franzen in zauberware.",
    },
    pt: {
      title: "Sobre",
      description:
        "Quem faz o Foldscape e porquê: um atlas de curiosidades matemáticas com curadoria de Simon Franzen na zauberware.",
    },
    sv: {
      title: "Om Foldscape",
      description:
        "Vem som gör Foldscape och varför: en atlas över matematiska kuriositeter, sammanställd av Simon Franzen på zauberware.",
    },
    no: {
      title: "Om Foldscape",
      description:
        "Hvem som lager Foldscape og hvorfor: et atlas over matematiske kuriositeter, kuratert av Simon Franzen i zauberware.",
    },
  },
  impressum: {
    en: {
      title: "Imprint",
      description:
        "Legal notice for Foldscape, a project of zauberware technologies GmbH & Co. KG.",
    },
    de: {
      title: "Impressum",
      description:
        "Impressum von Foldscape, einem Projekt der zauberware technologies GmbH & Co. KG.",
    },
    es: {
      title: "Aviso legal",
      description:
        "Aviso legal de Foldscape, un proyecto de zauberware technologies GmbH & Co. KG.",
    },
    fr: {
      title: "Mentions légales",
      description:
        "Mentions légales de Foldscape, un projet de zauberware technologies GmbH & Co. KG.",
    },
    it: {
      title: "Note legali",
      description:
        "Note legali di Foldscape, un progetto di zauberware technologies GmbH & Co. KG.",
    },
    pt: {
      title: "Aviso legal",
      description: "Aviso legal do Foldscape, um projeto da zauberware technologies GmbH & Co. KG.",
    },
    sv: {
      title: "Juridisk information",
      description:
        "Juridisk information om Foldscape, ett projekt från zauberware technologies GmbH & Co. KG.",
    },
    no: {
      title: "Juridisk informasjon",
      description:
        "Juridisk informasjon om Foldscape, et prosjekt fra zauberware technologies GmbH & Co. KG.",
    },
  },
  datenschutz: {
    en: {
      title: "Privacy",
      description: "How Foldscape handles data: no cookies, no tracking, hosting logs only.",
    },
    de: {
      title: "Datenschutz",
      description:
        "Wie Foldscape mit Daten umgeht: keine Cookies, kein Tracking, nur Protokolle des Hostings.",
    },
    es: {
      title: "Privacidad",
      description:
        "Cómo trata Foldscape los datos: sin cookies, sin seguimiento, solo registros del alojamiento.",
    },
    fr: {
      title: "Confidentialité",
      description:
        "Comment Foldscape traite les données : pas de cookies, pas de suivi, seulement les journaux de l'hébergeur.",
    },
    it: {
      title: "Privacy",
      description:
        "Come Foldscape tratta i dati: niente cookie, nessun tracciamento, solo i log dell'hosting.",
    },
    pt: {
      title: "Privacidade",
      description:
        "Como o Foldscape trata os dados: sem cookies, sem rastreio, apenas registos do alojamento.",
    },
    sv: {
      title: "Integritet",
      description:
        "Så hanterar Foldscape data: inga kakor, ingen spårning, bara loggar från webbhotellet.",
    },
    no: {
      title: "Personvern",
      description:
        "Slik håndterer Foldscape data: ingen informasjonskapsler, ingen sporing, bare logger fra driften.",
    },
  },
};

export function staticPageMetadata(page: StaticPage, locale: Locale): Metadata {
  const { title, description } = COPY[page][locale];
  // These routes have no opengraph-image file of their own, and setting
  // openGraph drops the inherited one, so the site card is named explicitly.
  return pageMetadata(`/${page}`, title, description, { locale, image: "/opengraph-image" });
}
