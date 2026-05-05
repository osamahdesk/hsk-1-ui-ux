import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { LESSONS, VOCAB } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";
import { markVocabLearned, shuffle } from "@/lib/utils";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

export default function Flashcards() {
  const c = useContent();
  const { lang } = useLang();
  const [lessonFilter, setLessonFilter] = useState("all");
  const [seed, setSeed] = useState(Date.now());
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);

  const deck = useMemo(() => {
    const base = lessonFilter === "all" ? VOCAB : VOCAB.filter((v) => String(v.lesson) === String(lessonFilter));
    return shuffle(base, seed);
  }, [lessonFilter, seed]);

  const card = deck[idx];

  const next = () => {
    setFlipped(false);
    if (idx + 1 >= deck.length) { setDone(true); return; }
    setIdx((i) => i + 1);
  };
  const prev = () => {
    setFlipped(false);
    setIdx((i) => Math.max(0, i - 1));
  };
  const restart = () => { setSeed(Date.now()); setIdx(0); setFlipped(false); setDone(false); };
  const know = () => { if (card) markVocabLearned(card.id); next(); };

  return (
    <PageShell tone="dark">
      <PageHeader eyebrow={c.flashcards.eyebrow} title={c.flashcards.title} subtitle={c.flashcards.subtitle} />
      <section>
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="label-eyebrow">{c.flashcards.filterByLesson}</span>
            <select
              value={lessonFilter}
              onChange={(e) => { setLessonFilter(e.target.value); setIdx(0); setSeed(Date.now()); setDone(false); }}
              className="bg-transparent border border-current/20 rounded-full px-3 py-2 text-[12px] font-mono uppercase tracking-widest"
            >
              <option value="all">{c.flashcards.allLessons}</option>
              {LESSONS.map((l) => (
                <option key={l.id} value={l.id}>{String(l.id).padStart(2, "0")} · {l.title[lang] || l.title.en}</option>
              ))}
            </select>
          </div>

          {done || !card ? (
            <div className="rounded-2xl border border-current/15 p-10 text-center">
              <div className="font-display text-3xl mb-4">{c.flashcards.done}</div>
              <button onClick={restart} className="btn-pill btn-accent">
                <RotateCcw size={14} /> {c.flashcards.restart}
              </button>
            </div>
          ) : (
            <>
              <div className="font-mono text-[11px] uppercase tracking-widest opacity-60 mb-3">
                {idx + 1} / {deck.length}
              </div>
              <div
                className={`flip-card mx-auto h-[280px] md:h-[360px] cursor-pointer ${flipped ? "flipped" : ""}`}
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFlipped((f) => !f)}
              >
                <div className="flip-card-inner">
                  <div className="flip-face bg-ink-0 text-ink-9 border border-current/15 p-8">
                    <div className="text-center">
                      <div className="font-han text-7xl md:text-8xl">{card.hanzi}</div>
                      <div className="mt-2 font-mono text-sm opacity-70">{c.flashcards.front}</div>
                    </div>
                  </div>
                  <div className="flip-face flip-back bg-accent text-ink-9 p-8">
                    <div className="text-center">
                      <div className="font-mono tracking-wider mb-2 text-lg">{card.pinyin}</div>
                      <div className="font-display text-3xl">{lang === "ar" ? card.ar : lang === "en" ? card.en : card.hanzi}</div>
                      <div className="mt-3 font-mono text-[11px] uppercase tracking-widest opacity-70">{card.type} · L{card.lesson}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 flex-wrap">
                <button onClick={prev} className="btn-pill btn-ghost">
                  <ChevronLeft size={14} /> {c.flashcards.prev}
                </button>
                <div className="flex items-center gap-2">
                  <button onClick={next} className="btn-pill btn-light">{c.flashcards.dontKnow}</button>
                  <button onClick={know} className="btn-pill btn-accent">{c.flashcards.know}</button>
                </div>
                <button onClick={next} className="btn-pill btn-ghost">
                  {c.flashcards.next} <ChevronRight size={14} />
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}
