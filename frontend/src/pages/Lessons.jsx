import React from "react";
import { Link } from "react-router-dom";
import PageShell, { PageHeader } from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { LESSONS } from "@/data/hsk1";
import { useContent, useLang, pickLang } from "@/lib/i18n";

export default function LessonsList() {
  const c = useContent();
  const { lang } = useLang();
  return (
    <PageShell tone="light">
      <PageHeader
        eyebrow={c.lessonsList.eyebrow}
        title={c.lessonsList.title}
        subtitle={c.lessonsList.subtitle}
      />
      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {LESSONS.map((l, i) => (
            <Reveal key={l.id} delay={(i % 6) * 40}>
              <Link
                to={`/lessons/${l.id}`}
                className="block rounded-2xl border border-ink-9/10 bg-ink-1/40 hover:bg-ink-1 transition-colors p-7 h-full"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-widest uppercase opacity-60">
                    {String(l.id).padStart(2, "0")} · HSK 1
                  </span>
                  <span className="dot-accent" />
                </div>
                <div className="mt-4 font-display text-2xl">{pickLang(l.title, lang)}</div>
                <p className="mt-2 opacity-70 text-[14px] leading-relaxed">{pickLang(l.intro, lang)}</p>
                <div className="mt-5 flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest opacity-60">
                  <span>{l.vocabIds.length} {c.lessonsList.vocabCount}</span>
                  <span>·</span>
                  <span>{l.grammar.length} {c.lessonsList.grammarCount}</span>
                  <span>·</span>
                  <span>{l.exercises.length} {c.lessonsList.exercisesCount}</span>
                </div>
                <div className="mt-5 inline-block btn-pill btn-light">{c.lessonsList.open}</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
