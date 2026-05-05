import React from "react";
import { Link } from "react-router-dom";
import PageShell, { PageHeader } from "@/components/PageShell";
import { LESSONS, VOCAB, lessonVocab } from "@/data/hsk1";
import { LESSON_EXTRAS, STUDY_NOTES } from "@/data/hsk1_extras";
import { useContent, useLang, pickLang } from "@/lib/i18n";

export default function Study() {
  const c = useContent();
  const { lang } = useLang();
  const s = c.study;

  const onPrint = () => {
    if (typeof window !== "undefined") window.print();
  };

  return (
    <PageShell tone="light">
      <PageHeader
        eyebrow={s.eyebrow}
        title={s.title}
        subtitle={s.subtitle}
        right={
          <div className="flex flex-col gap-2 items-end">
            <button onClick={onPrint} className="btn-pill btn-dark">{s.print}</button>
            <span className="font-mono text-[11px] tracking-widest opacity-60">
              {VOCAB.length} · {LESSONS.length} {c.lessonsList.eyebrow.toLowerCase?.() || ""}
            </span>
          </div>
        }
      />

      {/* Tones + sentence shape + exam tips — at the top so they're skim-friendly */}
      <section className="bg-ink-9 text-ink-0">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="label-eyebrow text-ink-2 mb-2">{s.tones}</div>
            <div className="font-display text-xl mb-3">{pickLang(STUDY_NOTES.toneRules.title, lang)}</div>
            <ul className="space-y-2 text-[14px]">
              {STUDY_NOTES.toneRules.items.map((it) => (
                <li key={it.tone} className="flex items-start gap-3">
                  <span className="font-mono w-12 shrink-0 opacity-60">{it.tone} · {it.marker}</span>
                  <span className="opacity-90">{pickLang(it.desc, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <div className="label-eyebrow text-ink-2 mb-2">{s.shape}</div>
            <div className="font-display text-xl mb-3">{pickLang(STUDY_NOTES.sentenceShape.title, lang)}</div>
            <ul className="space-y-2 text-[14px] leading-relaxed">
              {STUDY_NOTES.sentenceShape.bullets.map((b, i) => (
                <li key={i} className="opacity-90">— {pickLang(b, lang)}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-accent/40 bg-accent/10 p-6">
            <div className="label-eyebrow mb-2 text-accent">{s.tips}</div>
            <div className="font-display text-xl mb-3">{pickLang(STUDY_NOTES.examTips.title, lang)}</div>
            <ul className="space-y-2 text-[14px] leading-relaxed">
              {STUDY_NOTES.examTips.bullets.map((b, i) => (
                <li key={i}>★ {pickLang(b, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Per-lesson cram block: vocab + grammar + dialogues all in one scroll */}
      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="sticky top-2 z-10 mb-6 rounded-full bg-ink-0 border border-ink-9/15 backdrop-blur px-3 py-2 flex flex-wrap gap-1.5 print:hidden">
            <span className="font-mono text-[11px] uppercase tracking-widest opacity-60 px-2 py-1.5">
              {s.jumpToLesson} →
            </span>
            {LESSONS.map((l) => (
              <a key={l.id} href={`#l${l.id}`}
                className="px-2.5 py-1.5 rounded-full text-[12px] font-mono border border-ink-9/10 hover:bg-ink-9 hover:text-ink-0">
                {String(l.id).padStart(2, "0")}
              </a>
            ))}
          </div>

          {LESSONS.map((lesson) => {
            const v = lessonVocab(lesson.id);
            const extras = LESSON_EXTRAS[lesson.id] || {};
            const grammarAll = [...lesson.grammar, ...(extras.extraGrammar || [])];
            const dialogues = extras.dialogues || [];

            return (
              <article key={lesson.id} id={`l${lesson.id}`} className="mt-12 scroll-mt-24 border-t border-ink-9/15 pt-8">
                <header className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                  <div>
                    <div className="label-eyebrow opacity-60">
                      {s.lesson} {String(lesson.id).padStart(2, "0")}
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl tracking-tight mt-1">
                      {pickLang(lesson.title, lang)}
                    </h2>
                    <p className="opacity-70 max-w-[60ch] text-[14px] mt-2">
                      {pickLang(lesson.intro, lang)}
                    </p>
                  </div>
                  <Link to={`/lessons/${lesson.id}`} className="btn-pill btn-light text-[12px]">
                    {c.lessonsList.open} →
                  </Link>
                </header>

                {/* Vocab grid for this lesson */}
                <div className="mb-6">
                  <div className="label-eyebrow mb-3">{s.vocab}</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                    {v.map((w) => (
                      <div key={w.id} className="rounded-lg border border-ink-9/10 bg-ink-1/40 px-3 py-2">
                        <div className="flex items-baseline justify-between">
                          <span className="font-han text-2xl">{w.hanzi}</span>
                          <span className="font-mono text-[10.5px] tracking-wider opacity-60">{w.pinyin}</span>
                        </div>
                        <div className="text-[12.5px] mt-0.5 opacity-85">
                          {lang === "ar" ? w.ar : lang === "en" ? w.en : w.hanzi}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Grammar */}
                <div className="mb-6">
                  <div className="label-eyebrow mb-3">{s.grammar}</div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {grammarAll.map((g, i) => (
                      <div key={i} className="rounded-xl border border-ink-9/10 p-4 bg-ink-0">
                        <div className="font-display text-lg">{pickLang(g.title, lang)}</div>
                        <p className="opacity-70 text-[13px] leading-relaxed mt-1">{pickLang(g.explain, lang)}</p>
                        <div className="mt-3 space-y-2">
                          {g.examples.map((ex, j) => (
                            <div key={j} className="rounded-md bg-ink-1/40 border border-ink-9/10 p-2.5">
                              <div className="font-han text-lg leading-snug">{ex.cn}</div>
                              <div className="font-mono text-[11px] tracking-wider opacity-60">{ex.pinyin}</div>
                              <div className="opacity-85 text-[12.5px] mt-0.5">
                                {lang === "ar" ? ex.ar : lang === "en" ? ex.en : ex.cn}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reading + extra reading combined */}
                <div className="mb-6">
                  <div className="label-eyebrow mb-3">{c.lessonView.reading}: {pickLang(lesson.reading.title, lang)}</div>
                  <div className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-4 space-y-3">
                    {lesson.reading.paragraphs.map((p, i) => (
                      <div key={i}>
                        <div className="font-han text-lg leading-relaxed">{p.cn}</div>
                        <div className="font-mono text-[11px] tracking-wider opacity-60">{p.pinyin}</div>
                        <div className="opacity-85 text-[13px] mt-0.5">{lang === "ar" ? p.ar : lang === "en" ? p.en : p.cn}</div>
                      </div>
                    ))}
                    {(extras.extraReading || []).map((p, i) => (
                      <div key={`x${i}`} className="border-t border-ink-9/10 pt-3">
                        <div className="font-han text-lg leading-relaxed">{p.cn}</div>
                        <div className="font-mono text-[11px] tracking-wider opacity-60">{p.pinyin}</div>
                        <div className="opacity-85 text-[13px] mt-0.5">{lang === "ar" ? p.ar : lang === "en" ? p.en : p.cn}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dialogues */}
                {dialogues.length > 0 && (
                  <div className="mb-2">
                    <div className="label-eyebrow mb-3">{s.dialogues}</div>
                    <div className="grid md:grid-cols-2 gap-4">
                      {dialogues.map((dlg, di) => (
                        <div key={di} className="rounded-xl border border-ink-9/10 bg-ink-0 p-4 space-y-2.5">
                          {dlg.map((line, li) => (
                            <div key={li} className="border-l-2 border-accent ps-3">
                              <div className="font-han text-base leading-snug">{line.cn}</div>
                              <div className="font-mono text-[11px] tracking-wider opacity-60">{line.pinyin}</div>
                              <div className="text-[12.5px] opacity-85">{lang === "ar" ? line.ar : lang === "en" ? line.en : line.cn}</div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Final all-words index for last-minute scanning */}
      <section className="bg-ink-1/60 border-t border-ink-9/10 break-inside-avoid">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="label-eyebrow mb-4">{s.vocab}</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-1.5 text-[12.5px]">
            {VOCAB.map((w) => (
              <div key={w.id} className="rounded border border-ink-9/10 bg-ink-0 px-2.5 py-1.5 flex items-baseline gap-2">
                <span className="font-han text-base">{w.hanzi}</span>
                <span className="font-mono text-[10.5px] tracking-wider opacity-55">{w.pinyin}</span>
                <span className="ms-auto opacity-80">{lang === "ar" ? w.ar : lang === "en" ? w.en : w.hanzi}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
