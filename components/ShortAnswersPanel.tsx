"use client";

import { Reveal } from "@/components/Reveal";
import { useI18n } from "@/lib/i18n/context";
import type { ShortAnswers } from "@/lib/short-answers/types";

export function ShortAnswersPanel({ answers, accent }: { answers: ShortAnswers; accent: string }) {
  const { locale, u } = useI18n();
  const items = answers[locale];
  if (!items) return null;
  return (
    <Reveal>
      <section className="glass hairline mx-auto mb-24 max-w-3xl space-y-8 rounded-2xl border p-8 md:p-10">
        <div className={`font-mono text-[10px] uppercase tracking-widest2 ${accent}`}>
          {u.shortAnswers ?? "In short"}
        </div>
        {items.map(({ question, answer }) => (
          <div key={question} className="space-y-3">
            <h2 className="math-italic text-2xl leading-tight md:text-3xl">{question}</h2>
            <p className="leading-relaxed text-ink-100">{answer}</p>
          </div>
        ))}
      </section>
    </Reveal>
  );
}
