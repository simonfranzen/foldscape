import type { Locale } from "@/lib/i18n/types";

// Plain questions and answers shown directly below a story's hero. The story
// headings are narrative; these carry the wording people type into a search.
// Locales without an entry render nothing, never the English text.
export type ShortAnswers = Partial<Record<Locale, Array<{ question: string; answer: string }>>>;
