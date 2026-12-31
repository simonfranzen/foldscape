// Data invariants for the atlas. These are pure data assertions: no DOM,
// no React. They are the cheapest tests in this suite and the most likely
// to catch real regressions (a missing locale string, a topic with no page,
// an edge that points at a deleted topic, etc.).

import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { TOPICS, type TopicId } from "@/lib/topics";
import { TOPIC_EDGES } from "@/lib/topicEdges";
import { TOPIC_HUBS } from "@/lib/topicHubs";
import { TOPIC_LINKS } from "@/lib/topicLinks";
import { relatedTopics } from "@/lib/relatedTopics";
import { ATLAS } from "@/lib/i18n/atlas";
import { applications as en } from "@/lib/i18n/applications.en";
import { applications as de } from "@/lib/i18n/applications.de";
import { applications as es } from "@/lib/i18n/applications.es";
import { applications as fr } from "@/lib/i18n/applications.fr";
import { applications as it_ } from "@/lib/i18n/applications.it";
import { applications as pt } from "@/lib/i18n/applications.pt";
import { applications as sv } from "@/lib/i18n/applications.sv";
import { applications as no } from "@/lib/i18n/applications.no";

import { MESSAGES } from "@/lib/i18n/messages";
import { UI } from "@/lib/i18n/ui";
import { LOCALES, type Locale } from "@/lib/i18n/types";
import { TOPIC_SEO } from "@/lib/seo/descriptions";
import { LOCALISED_DESCRIPTIONS } from "@/lib/seo/descriptions.localised";
import { EN_PLACEHOLDERS } from "@/lib/i18n/placeholders";
import { ROOM_TITLES } from "@/lib/seo/roomTitles";
import { TOPIC_SUBROUTES } from "@/lib/seo/routes";
import { serializeJsonLd, topicJsonLd } from "@/lib/seo/jsonld";

const TOPIC_IDS = TOPICS.map((t) => t.id);
const TOPIC_ID_SET = new Set<TopicId>(TOPIC_IDS);
const REPO_ROOT = join(__dirname, "..");

const HUBS_PER_CATEGORY = 2;
const CATEGORIES = ["logic", "computation", "chaos", "geometry", "analysis", "paradox"] as const;

// Walk every key path in `template` and collect missing paths in `candidate`.
// A key is considered required iff its value in the EN template is not
// undefined; optional fields are simply absent in the template and don't
// generate a check. Arrays are treated as leaves; we don't recurse into them.
function missingKeyPaths(template: unknown, candidate: unknown, prefix = ""): string[] {
  if (template === null || typeof template !== "object" || Array.isArray(template)) return [];
  if (candidate === null || typeof candidate !== "object" || Array.isArray(candidate)) {
    return [prefix || "<root>"];
  }
  const missing: string[] = [];
  for (const key of Object.keys(template as Record<string, unknown>)) {
    const tVal = (template as Record<string, unknown>)[key];
    if (tVal === undefined) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    if (!(key in (candidate as Record<string, unknown>))) {
      missing.push(path);
      continue;
    }
    const cVal = (candidate as Record<string, unknown>)[key];
    if (cVal === undefined) {
      missing.push(path);
      continue;
    }
    missing.push(...missingKeyPaths(tVal, cVal, path));
  }
  return missing;
}

describe("topic registry", () => {
  it("every Topic.href matches /<id>", () => {
    for (const t of TOPICS) {
      expect(t.href).toBe(`/${t.id}`);
    }
  });

  it("topic ids are unique", () => {
    expect(new Set(TOPIC_IDS).size).toBe(TOPIC_IDS.length);
  });

  it("there is a story page on disk for every topic", () => {
    const missing = TOPICS.filter(
      (t) => !existsSync(join(REPO_ROOT, "app", "[locale]", t.id, "page.tsx")),
    ).map((t) => t.id);
    expect(missing, `missing app/[locale]/<id>/page.tsx for: ${missing.join(", ")}`).toEqual([]);
  });
});

describe("topic edges", () => {
  it("every edge endpoint references a known topic id", () => {
    const dangling: string[] = [];
    for (const e of TOPIC_EDGES) {
      if (!TOPIC_ID_SET.has(e.a)) dangling.push(`edge.a=${e.a}`);
      if (!TOPIC_ID_SET.has(e.b)) dangling.push(`edge.b=${e.b}`);
    }
    expect(dangling).toEqual([]);
  });

  it("no self-loops", () => {
    const loops = TOPIC_EDGES.filter((e) => e.a === e.b);
    expect(loops).toEqual([]);
  });
});

describe("topic links", () => {
  it("TOPIC_LINKS has an entry for every TopicId", () => {
    const missing = TOPIC_IDS.filter((id) => !(id in TOPIC_LINKS));
    expect(missing).toEqual([]);
  });

  it("every TOPIC_LINKS entry has at least one link with a non-empty href", () => {
    for (const id of TOPIC_IDS) {
      const links = TOPIC_LINKS[id];
      expect(links.length, `${id} has no links`).toBeGreaterThan(0);
      for (const l of links) {
        expect(l.href.length).toBeGreaterThan(0);
        expect(l.label.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("related explorers", () => {
  it("every topic is linked from at least two other topics", () => {
    const inbound = new Map<TopicId, number>(TOPIC_IDS.map((id) => [id, 0]));
    for (const id of TOPIC_IDS) {
      const related = relatedTopics(id);
      expect(related).not.toContain(id);
      for (const r of related) inbound.set(r, inbound.get(r)! + 1);
    }
    expect([...inbound].filter(([, n]) => n < 2)).toEqual([]);
  });
});

describe("topic hubs", () => {
  it("hub count is bounded by HUBS_PER_CATEGORY × #categories", () => {
    expect(TOPIC_HUBS.size).toBeLessThanOrEqual(HUBS_PER_CATEGORY * CATEGORIES.length);
  });

  it("every category has at least one hub (non-empty derivation)", () => {
    const hubsByCat = new Map<string, number>();
    for (const id of TOPIC_HUBS) {
      const topic = TOPICS.find((t) => t.id === id)!;
      hubsByCat.set(topic.category, (hubsByCat.get(topic.category) ?? 0) + 1);
    }
    for (const cat of CATEGORIES) {
      expect(hubsByCat.get(cat) ?? 0, `category ${cat} has no hubs`).toBeGreaterThan(0);
    }
  });
});

describe("i18n: ATLAS topics coverage", () => {
  for (const locale of LOCALES) {
    it(`${locale}: has an entry for every TopicId`, () => {
      const dict = ATLAS[locale as Locale];
      const missing = TOPIC_IDS.filter((id) => !dict.topics[id]);
      expect(missing).toEqual([]);
    });

    it(`${locale}: every topic entry has non-empty title/tagline/body`, () => {
      const dict = ATLAS[locale as Locale];
      const blanks: string[] = [];
      for (const id of TOPIC_IDS) {
        const e = dict.topics[id];
        if (!e || !e.title || !e.tagline || !e.body) blanks.push(id);
      }
      expect(blanks).toEqual([]);
    });
  }
});

describe("i18n: EN ↔ DE key parity", () => {
  // EN and DE are the two locales the project guarantees are fully filled in
  // for every key (per CLAUDE.md). The other six locales may legitimately
  // omit fields that the interface declares optional: the call sites
  // fall back to the EN literal via `??`. So we only enforce parity between
  // EN and DE here; the other locales are covered by the targeted
  // "topics map is non-empty" check above, which is the high-value invariant.
  const bundles: Array<{ name: string; dict: Record<Locale, unknown> }> = [
    { name: "MESSAGES", dict: MESSAGES as Record<Locale, unknown> },
    { name: "ATLAS", dict: ATLAS as Record<Locale, unknown> },
    { name: "UI", dict: UI as Record<Locale, unknown> },
  ];

  for (const { name, dict } of bundles) {
    it(`${name}: DE carries every key present in EN`, () => {
      const missing = missingKeyPaths(dict.en, dict.de);
      expect(missing, `${name}.de missing: ${missing.join(", ")}`).toEqual([]);
    });
    it(`${name}: EN carries every key present in DE`, () => {
      const missing = missingKeyPaths(dict.de, dict.en);
      expect(missing, `${name}.en missing: ${missing.join(", ")}`).toEqual([]);
    });
  }
});

describe("search metadata", () => {
  // Google truncates around 155 to 160 characters; much shorter wastes the
  // snippet. Dashes as punctuation are a house style rule for public copy.
  for (const id of TOPIC_IDS) {
    it(`${id} has a 140 to 160 character description without dashes`, () => {
      const { title, description } = TOPIC_SEO[id];
      expect(description.length).toBeGreaterThanOrEqual(140);
      expect(description.length).toBeLessThanOrEqual(160);
      for (const text of [description, title ?? ""]) {
        expect(text).not.toMatch(/[\u2013\u2014]| - /);
      }
    });
  }

  it("translated descriptions are complete sentences of snippet length", () => {
    for (const [locale, map] of Object.entries(LOCALISED_DESCRIPTIONS)) {
      const bad = Object.entries(map).filter(
        ([, d]) => d.length < 125 || d.length > 160 || !/[.?!]$/.test(d),
      );
      expect(bad, locale).toEqual([]);
      expect(new Set(Object.values(map)).size, locale).toBe(Object.keys(map).length);
    }
  });

  it("no translated atlas card still shows the English placeholder", () => {
    const english = LOCALES.filter((l) => l !== "en").flatMap((l) =>
      Object.entries(EN_PLACEHOLDERS)
        .filter(([id, en]) => ATLAS[l].topics[id as TopicId].body === en.body)
        .map(([id]) => `${l}/${id}`),
    );
    expect(english).toEqual([]);
  });

  it("every room has its own search title that fits a result line", () => {
    const rooms = TOPIC_IDS.flatMap((id) => (TOPIC_SUBROUTES[id] ?? []).map((s) => `${id}/${s}`));
    expect(Object.keys(ROOM_TITLES).sort()).toEqual(rooms.sort());
    for (const lang of ["en", "de"] as const) {
      const titles = rooms.map((r) => ROOM_TITLES[r][lang]);
      expect(titles.filter((t) => t.length > 53)).toEqual([]);
      expect(new Set(titles).size).toBe(titles.length);
    }
  });

  it("JSON-LD escapes < so it cannot close the script tag", () => {
    const out = serializeJsonLd({ name: "</script><b>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out)).toEqual({ name: "</script><b>" });
  });

  it("topic JSON-LD carries an Article and a two-step breadcrumb", () => {
    const [article, crumbs] = topicJsonLd("lorenz");
    expect(article["@type"]).toContain("Article");
    expect(article.url).toBe("https://foldscape.zauberware.com/lorenz");
    expect((crumbs.itemListElement as unknown[]).length).toBe(2);
  });
});

// The site uses no em or en dashes anywhere, in copy or in comments. A new
// one would slip in unnoticed in eight languages, so the tree is scanned.
describe("no dashes as punctuation", () => {
  it("finds no em or en dash under app/, components/, lib/ and tests/", async () => {
    const { readdirSync, readFileSync } = await import("node:fs");
    // Built from code points so this file does not contain the characters.
    const DASH = new RegExp(`[${String.fromCharCode(0x2013, 0x2014)}]`);
    const hits: string[] = [];
    const walk = (dir: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else if (/\.(tsx?|css|svg|mjs)$/.test(e.name)) {
          readFileSync(p, "utf8")
            .split("\n")
            .forEach((line, i) => {
              if (DASH.test(line)) hits.push(`${p.replace(REPO_ROOT, "")}:${i + 1}`);
            });
        }
      }
    };
    for (const d of ["app", "components", "lib", "tests"]) walk(join(REPO_ROOT, d));
    expect(hits.slice(0, 20)).toEqual([]);
  });
});

describe("topic applications", () => {
  it("cover the same topics in every locale, since there is no English fallback", () => {
    const topics = Object.keys(en).sort();
    for (const applications of [de, es, fr, it_, pt, sv, no]) {
      expect(Object.keys(applications).sort()).toEqual(topics);
    }
  });
});
