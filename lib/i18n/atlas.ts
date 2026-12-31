// Landing page + per-topic strings in 8 languages. The topic body is one
// concise paragraph that explains the curiosity to a layperson, accurate
// enough that a mathematician will not wince.

import type { Locale } from "./types";
import type { TopicId } from "../topics";
import { en } from "./atlas.en";
import { de } from "./atlas.de";
import { es } from "./atlas.es";
import { fr } from "./atlas.fr";
import { it } from "./atlas.it";
import { pt } from "./atlas.pt";
import { sv } from "./atlas.sv";
import { no } from "./atlas.no";

export interface AtlasDict {
  landing: {
    pretitle: string;
    title1: string;
    title2: string;
    subtitle: string;
    hook: string;
    intro1: string;
    intro2: string;
    forWhomLabel: string;
    forWhom: string;
    motivationLabel: string;
    motivation: string;
    browseLabel: string;
    statusInteractive: string;
    statusStub: string;
    categoryLogic: string;
    categoryComputation: string;
    categoryChaos: string;
    categoryGeometry: string;
    categoryAnalysis: string;
    categoryParadox: string;
    enterTopic: string;
    inDevelopment: string;
    authoredByPrefix: string;
    authoredByName: string;
    authoredByOrg: string;
    // Atlas-as-constellation strings (optional, fall back in English in
    // TopicConstellation when a locale hasn't filled them in yet).
    constellationAriaLabel?: string;
    constellationHint?: string;
    viewConstellation?: string;
    viewList?: string;
    // v2 spotlight constellation additions. Optional so locales that haven't
    // been translated yet fall back to English literals at the call site.
    constellationSearchLabel?: string;
    constellationSearchPlaceholder?: string;
    constellationEmpty?: string;
    // v3 cluster-expand constellation additions. Optional, EN literals as
    // fallback so untranslated locales keep working.
    constellationExpandHint?: string;
    constellationClose?: string;
    constellationCategoryHint?: string;
    // Always-visible "back to overview" pill shown when a cluster is zoomed.
    // Different from constellationClose (the older small Close button): this
    // one is the primary escape hatch from a zoomed-in state.
    constellationCloseZoom?: string;
  };
  nav: {
    atlas: string;
  };
  footer: {
    author: string;
  };
  comingSoon: {
    title: string;
    body: string;
    back: string;
  };
  topics: Record<TopicId, { title: string; tagline: string; body: string }>;
}

// All locales at once, for the server and tests. Client code reads the active
// locale from useI18n(); importing this there would ship every language.
export const ATLAS: Record<Locale, AtlasDict> = { en, de, es, fr, it, pt, sv, no };
