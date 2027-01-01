# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Next dev server at http://localhost:3000.
- `npm run build`: production build. Use this (not just `dev`) before reporting big changes as done.
- `npm run start`: serve a built bundle.
- `npm run typecheck`: `tsc --noEmit`. **The bar for "done" on any edit.** Strict mode is on.
- `npm test`: Vitest suite under `tests/` (jsdom env). `npm run test:watch` for the watch loop.
- `npm run lint`: ESLint 9 (flat config) over `app/`, `components/`, `lib/`, `tests/`. Warnings allowed, errors fail. `npm run lint:fix` auto-fixes the safe ones.
- `npm run format`: Prettier (+ `prettier-plugin-tailwindcss` for class ordering). `npm run format:check` is the CI variant.

Typecheck, tests, and lint are the gates. Prettier is the formatter: run `npm run format` before committing big changes.

### Tests (three tiers)

1. **Data invariants** (`tests/data-invariants.test.ts`): every `TopicId` has an atlas card per locale, every edge endpoint exists, `TOPIC_LINKS` covers every id, a story page exists on disk for every id, EN ↔ DE key parity for the four i18n bundles (`MESSAGES`, `ATLAS`, `UI`, `BODIES`). Optional fields the other six locales legitimately omit are not checked: the call sites fall back to EN literals.
2. **Pure utility tests** (`tests/utilities.test.ts`): `speakLatex` (exported from `components/Formula.tsx`) and the hub-derivation in `lib/topicHubs.ts`.
3. **Render smoke** (`tests/render-smoke.test.tsx`): landing, one story page (`/banach`), and `TopicConstellation` mount without throwing. `next/navigation` is mocked; the canvas-based `LandingBackdrop` is stubbed because jsdom can't satisfy a 2d context.

## Big-picture architecture

### Topic registry → story page → explorer

Every "room" in the atlas is three things tied together by a `TopicId`:

1. **Entry in `lib/topics.ts`**: `TOPICS: Topic[]` with `id`, `href`, `status`, `category`, `glyph`, `formula`, `sections`. Category is one of `logic | computation | chaos | geometry | analysis | paradox` and drives accent colour + constellation cluster placement.
2. **Story page** at `app/[locale]/<topic>/page.tsx`: long-form prose wrapped in `<StoryPageShell>`. Often carries its own inline `RICH_STORY: Record<Locale, RichStory>` constant (8 entries), but smaller pages pull from the shared `s.pages.<topic>` via `useI18n()`. **Both patterns coexist by design**: use the inline `RICH_STORY` pattern when a page has lots of locale-specific prose; keep small pages on shared stories.
3. **Explorer** at `app/[locale]/<topic>/explorer/page.tsx`: the interactive playground. Same i18n choices apply.

`lib/topicEdges.ts` (curated affinities) + `lib/topicHubs.ts` (auto-derived hub-of-its-category by graph degree) feed the Atlas constellation on the landing page.

### i18n: five bundles, two patterns

8 locales (`en, de, es, fr, it, pt, sv, no`). The `I18nProvider` in `lib/i18n/context.tsx` exposes via `useI18n()`:

| key            | source                              | what it holds                                                       |
| -------------- | ----------------------------------- | ------------------------------------------------------------------- |
| `a`            | `lib/i18n/atlas.<locale>.ts`        | Landing copy + per-topic title/tagline/body for atlas cards.        |
| `s`            | `lib/i18n/stories.<locale>.ts`      | Long-form stories of the pages without an inline `RICH_STORY`.      |
| `applications` | `lib/i18n/applications.<locale>.ts` | "Where you meet it" entries per topic, same topics in every locale. |
| `u`            | `lib/i18n/ui.ts`                    | Common UI strings (back, sound, further, applications).             |
| `t`            | `lib/i18n/messages.ts`              | Nav/footer/hero/section labels.                                     |
| `b`            | `lib/i18n/bodies.ts`                | Body copy bundle.                                                   |

**A page downloads one language.** `lib/i18n/LocaleProvider.tsx` loads `providers/<locale>.tsx` as its own chunk, which bundles `a`, `s` and `applications`. Client code reads them from `useI18n()`; importing the `ATLAS` record there would ship all eight languages again. The layout has no Suspense boundary around the provider on purpose: with one, the prerendered text sits in a hidden block until a script reveals it.

`<Reveal eager>` is for the lines a visitor sees first: visible from the first paint, without waiting for JavaScript.

**Short answers** (`lib/short-answers/<topic>.ts`, EN + DE, rendered by `components/ShortAnswersPanel.tsx`) are plain questions and answers below the hero, worded the way people search. Pass them as `shortAnswers` to `<StoryPageShell>`.

For topic-specific prose, the **inline `RICH_STORY: Record<Locale, RichStory>` pattern** (see `app/[locale]/banach/page.tsx`, `app/[locale]/lorenz/page.tsx`) is preferred over fattening the shared stories bundle. Same pattern extends to explorers: they declare a local `RICH_EXPLORER` keyed by `Locale` if they need a lot of UI strings.

`AtlasDict` allows optional fields so newer keys only need EN+DE filled in; other locales fall through via `??`. Don't break this: make new i18n fields optional on the interface unless you fill all 8.

**The locale is a path segment.** Every route lives under `app/[locale]/`; `/de/lorenz` is German, the bare `/lorenz` is English (a rewrite in `next.config.mjs` maps unprefixed paths onto the internal `/en/...` routes, and `/en/...` redirects to the bare path). `app/[locale]/layout.tsx` passes the segment to `I18nProvider`, so every locale is prerendered in its own language with its own `<html lang>`, canonical and hreflang. The provider never detects a language from the browser: a URL must show the same language to readers and crawlers. Consequences:

- Internal links use `components/LocaleLink.tsx` (default export, drop-in for `next/link`) or `useI18n().href(path)` for `router.push`. A plain `next/link` to `/x` would drop a German reader back into English.
- Compare paths with `useBarePathname()` (locale stripped), not `usePathname()`.
- Route `layout.tsx` files export `generateMetadata` and pass the resolved locale to `topicMetadata` / `topicSubpageMetadata` / `pageMetadata` (`lib/og/metadata.ts`).
- Old `?lang=de` links redirect permanently to `/de/...`.

**Explorer guides** (`lib/explorer-guides/<topic>.ts`, rendered by `components/ExplorerGuide.tsx`) are the long server-rendered text of each sub-room and are registered in `lib/explorer-guides/index.ts`. A sub-room is indexable exactly in the locales its guide covers; the others render with a translated UI but carry `noindex` and stay out of the sitemap. A guide describes the real implementation, so update it when you change an explorer's behaviour, controls or presets.

### Visual identity layers

- **Atlas constellation** (`components/TopicConstellation.tsx`): landing-page navigation. Default sky shows only hubs (12 stars); category clusters expand on click. Pure SVG, deterministic hash-seeded layout (no force sim, no zoom). Edges are quadratic Beziers; labels carry an ink-950 stroke halo via `paint-order: stroke fill` so they read on top of lines. Mobile (<720px) falls back to a card list inside the same component.
- **Signature heroes** (`components/signature/*.tsx`): per-topic visual identity in the hero slot of `<StoryPageShell signature={...}>`. Each is a self-contained SVG/Canvas component that respects `prefers-reduced-motion` with a static fallback. Examples: `GodelLoopHero` (text along a lemniscate), `HaltingTapeHero` (live Turing tape), `FourColorVoronoiHero` (re-coloured Voronoi with hatch patterns for protanopia), `MobiusStripHero`.
- **Demo components** under `components/` are inline interactives. DPR-aware, `requestAnimationFrame`-driven, accessible. Clamp numerical state to avoid NaN cascades on aggressive params (see `TuringGrayScott.tsx`).

### Formula rendering

`components/Formula.tsx` wraps KaTeX with:

- `output: "htmlAndMathml"` so screen readers get MathML.
- `aria-label` set to a best-effort speakable form of the LaTeX (overrideable via prop).
- Empty `span[role="math"]` gets a `min-height` CLS guard from `globals.css`.

The text fonts (Inter, JetBrains Mono, Cormorant Garamond) are declared in `app/fonts.css` and served from `public/fonts/`. Do not go back to `next/font/google`: it downloads the fonts during every build, and a failed download breaks CI and the deploy.

KaTeX fonts are loaded from `public/fonts/` (the four hot variants are copied locally) with `font-display: swap` overrides + `<link rel="preload">` in `app/[locale]/layout.tsx`. This kills the FOIT that the upstream `font-display: block` produces. **Don't revert this**: it's the fix for "formulas look weird for half a second".

### Accessibility + motion

- Skip-link in `app/[locale]/layout.tsx` → `#main`.
- Global focus-visible ring in `globals.css` (violet accent).
- `@media (prefers-reduced-motion: reduce)` rule in `globals.css` kills `.reveal`, `.shimmer-text`, `.float-gentle`, `.pulse-glow`, plus a blanket `*` rule shortening transition/animation durations. Per-component canvases also check the media query and freeze.
- Browser-native view transitions are enabled via `experimental.viewTransition: true` in `next.config.mjs` + the `@view-transition { navigation: auto }` rule.

## Conventions specific to this repo

- "use client" at top of any component that uses state/refs/effect.
- No emojis in code unless they're already a topic `glyph` in `lib/topics.ts`.
- German prose is gender-neutral (_Studierende_, _Mathematiker:innen_). When writing German low-quotes, use `„text\"` (escaped) or French guillemets `«text»`, never `„text"` with an ASCII closing quote, because the unescaped `"` terminates the JS string and breaks the build.
- Inline comments explain **why** (constraint, invariant, surprising choice), not what. Look at `lib/topicEdges.ts` or `components/TopicConstellation.tsx` for the comment voice.
- Tailwind utilities first; custom CSS only in `app/globals.css` when utilities can't express it. Accent palette: `signal-violet`, `signal-cyan`, `signal-amber`, `signal-rose`.

## Adding a topic (workflow)

1. Add `TopicId` and a `TOPICS` entry in `lib/topics.ts`.
2. Optionally add affinity edges in `lib/topicEdges.ts`.
3. Atlas-card copy → EN in `lib/i18n/placeholders.ts`, the other seven locales in `lib/i18n/atlas.<locale>.ts` (a test rejects cards left in English).
4. `app/[locale]/<topic>/page.tsx`: start from `app/[locale]/apollonian/page.tsx` (simple) or `app/[locale]/banach/page.tsx` (full inline `RICH_STORY` pattern). Use `<StoryPageShell>` for the hero; pass a `signature` if the topic has a hero artefact.
5. `app/[locale]/<topic>/explorer/page.tsx` for the interactive room, plus `lib/explorer-guides/<topic>.ts` (EN + DE) wired in via `ExplorerGuideSection` / `ExplorerHelpButton`, and `layout.tsx` files with `generateMetadata` (copy `app/[locale]/lorenz/`). Register the sub-room in `lib/seo/routes.ts` and give it an EN and DE search title in `lib/seo/roomTitles.ts`. Meta descriptions go into `lib/seo/descriptions.ts` (EN) and `lib/seo/descriptions.localised.ts` (the other seven).
6. Demo components under `components/<Topic>...tsx`.
7. `npm run typecheck`.
