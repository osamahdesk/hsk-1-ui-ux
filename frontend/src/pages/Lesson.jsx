import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageShell, { PageHeader } from "@/components/PageShell";
import ClickableHanzi from "@/components/WordPopover";
import { LESSONS, lessonVocab } from "@/data/hsk1";
import { LESSON_EXTRAS } from "@/data/hsk1_extras";
import { useContent, useLang, pickLang } from "@/lib/i18n";
import { markLessonProgress, loadProgress } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

function Exercise({ ex, lang, c }) {
  const [picked, setPicked] = useState(null);
  const [order, setOrder] = useState(ex.type === "reorder" ? [...(ex.tokens || [])] : null);
  const [revealed, setRevealed] = useState(false);

  if (ex.type === "mcq") {
    return (
      <div className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
        <div className="font-display text-lg">{pickLang(ex.question, lang)}</div>
        <div className="mt-4 grid sm:grid-cols-3 gap-3">
          {ex.options.map((o) => {
            const isCorrect = revealed && o.id === ex.answer;
            const isWrong = revealed && picked === o.id && o.id !== ex.answer;
            return (
              <button
                key={o.id}
                onClick={() => { setPicked(o.id); setRevealed(true); }}
                className={`px-4 py-3 rounded-lg border text-start font-han ${
                  isCorrect ? "border-accent bg-accent/15" :
                  isWrong   ? "border-brick bg-brick/15" :
                              "border-ink-9/15 hover:bg-ink-1"
                }`}
              >
                {pickLang(o, lang) || o.cn || o.en}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-3 font-mono text-[11px] uppercase tracking-widest">
            {picked === ex.answer ? c.exercises.correct : c.exercises.wrong}
          </div>
        )}
      </div>
    );
  }

  if (ex.type === "fill") {
    return (
      <div className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
        <div className="font-display text-lg font-han">
          {ex.sentence.cn} <span className="opacity-60 font-mono text-sm">— {ex.sentence.pinyin}</span>
        </div>
        <p className="mt-2 opacity-70 text-[13.5px]">{pickLang(ex.prompt, lang)}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {ex.options.map((o) => {
            const isCorrect = revealed && o === ex.answer;
            const isWrong = revealed && picked === o && o !== ex.answer;
            return (
              <button
                key={o}
                onClick={() => { setPicked(o); setRevealed(true); }}
                className={`px-4 py-2 rounded-lg border font-han text-lg ${
                  isCorrect ? "border-accent bg-accent/15" :
                  isWrong   ? "border-brick bg-brick/15" :
                              "border-ink-9/15 hover:bg-ink-1"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
        {revealed && (
          <div className="mt-3 font-mono text-[11px] uppercase tracking-widest">
            {picked === ex.answer ? c.exercises.correct : c.exercises.wrong}
          </div>
        )}
      </div>
    );
  }

  if (ex.type === "match") {
    return (
      <div className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
        <div className="font-display text-lg">{pickLang(ex.prompt, lang)}</div>
        <div className="mt-4 grid sm:grid-cols-2 gap-3">
          {ex.pairs.map((pair, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-ink-9/15 px-4 py-3">
              <span className="font-han text-2xl">{pair.left}</span>
              <span className="opacity-80">{lang === "ar" ? pair.rightAr : pair.rightEn}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (ex.type === "reorder") {
    const correct = revealed && JSON.stringify(order) === JSON.stringify(ex.answer);
    const move = (i, dir) => {
      const next = [...order];
      const j = i + dir;
      if (j < 0 || j >= next.length) return;
      [next[i], next[j]] = [next[j], next[i]];
      setOrder(next);
    };
    return (
      <div className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
        <div className="font-display text-lg">{pickLang(ex.prompt, lang)}</div>
        <div className="mt-4 flex flex-wrap gap-2 items-center">
          {order.map((tok, i) => (
            <span key={i} className="inline-flex items-center gap-1 px-3 py-2 rounded-md border border-ink-9/15 bg-ink-0 font-han text-lg">
              <button onClick={() => move(i, -1)} aria-label="left" className="opacity-50 hover:opacity-100"><ChevronLeft size={14} /></button>
              {tok}
              <button onClick={() => move(i, 1)} aria-label="right" className="opacity-50 hover:opacity-100"><ChevronRight size={14} /></button>
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button onClick={() => setRevealed(true)} className="btn-pill btn-dark">{c.exercises.check}</button>
          {revealed && (
            <span className="font-mono text-[11px] uppercase tracking-widest">
              {correct ? c.exercises.correct : c.exercises.wrong}
            </span>
          )}
        </div>
      </div>
    );
  }
  return null;
}

export default function LessonView() {
  const { id } = useParams();
  const c = useContent();
  const { lang } = useLang();
  const lesson = LESSONS.find((l) => String(l.id) === String(id));
  const [progressTick, setProgressTick] = useState(0);

  if (!lesson) {
    return (
      <PageShell tone="light">
        <PageHeader title="404" subtitle="Lesson not found." eyebrow="HSK 1" />
      </PageShell>
    );
  }

  const status = loadProgress().lessons[lesson.id]?.status;
  const vocab = lessonVocab(lesson.id);
  const extras = LESSON_EXTRAS[lesson.id] || {};
  const grammarAll = [...lesson.grammar, ...(extras.extraGrammar || [])];
  const readingExtra = extras.extraReading || [];
  const dialogues = extras.dialogues || [];
  const exercisesAll = [...lesson.exercises, ...(extras.extraExercises || [])];
  const prev = LESSONS.find((l) => l.id === lesson.id - 1);
  const next = LESSONS.find((l) => l.id === lesson.id + 1);

  const onMarkDone = () => {
    markLessonProgress(lesson.id, "done");
    setProgressTick((t) => t + 1);
  };

  return (
    <PageShell tone="light" key={progressTick}>
      <PageHeader
        eyebrow={`${c.lessonsList.eyebrow} · ${String(lesson.id).padStart(2, "0")}`}
        title={pickLang(lesson.title, lang)}
        subtitle={pickLang(lesson.intro, lang)}
        right={
          <button onClick={onMarkDone} className={`btn-pill ${status === "done" ? "btn-accent" : "btn-dark"}`}>
            {status === "done" ? c.lessonView.doneState : c.lessonView.markDone}
          </button>
        }
      />

      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="label-eyebrow mb-4">{c.lessonView.vocab}</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {vocab.map((v) => (
              <div key={v.id} className="rounded-xl border border-ink-9/10 p-4 bg-ink-1/40">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-han text-3xl">{v.hanzi}</span>
                  <span className="font-mono text-[12px] tracking-wider opacity-70">{v.pinyin}</span>
                </div>
                <div className="mt-2 text-[14px]">
                  {lang === "ar" ? v.ar : lang === "en" ? v.en : v.hanzi}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-widest opacity-60">{v.type}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-9 text-ink-0">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14">
          <div className="label-eyebrow text-ink-2 mb-5">{c.lessonView.grammar}</div>
          <div className="grid md:grid-cols-2 gap-5">
            {grammarAll.map((g, i) => (
              <div key={i} className="rounded-2xl border border-white/10 p-6 bg-white/[0.03]">
                <div className="font-display text-xl">{pickLang(g.title, lang)}</div>
                <p className="mt-2 opacity-80 text-[14px] leading-relaxed">{pickLang(g.explain, lang)}</p>
                <div className="mt-4 space-y-2">
                  {g.examples.map((ex, j) => (
                    <div key={j} className="rounded-lg bg-ink-9 border border-white/10 p-3">
                      <ClickableHanzi text={ex.cn} className="text-2xl" />
                      <div className="font-mono text-[11px] tracking-widest opacity-60 mt-1">{ex.pinyin}</div>
                      <div className="mt-1 opacity-80 text-[14px]">
                        {lang === "ar" ? ex.ar : lang === "en" ? ex.en : ex.cn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="label-eyebrow mb-2">{c.lessonView.reading}</div>
          <div className="font-display text-2xl mb-4">{pickLang(lesson.reading.title, lang)}</div>
          <div className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6 space-y-5">
            {lesson.reading.paragraphs.map((p, i) => (
              <div key={i}>
                <div className="text-2xl leading-relaxed">
                  <ClickableHanzi text={p.cn} />
                </div>
                <div className="font-mono text-[12px] tracking-widest opacity-60 mt-1">{p.pinyin}</div>
                <div className="mt-1 opacity-80 text-[14px]">
                  {lang === "ar" ? p.ar : lang === "en" ? p.en : p.cn}
                </div>
              </div>
            ))}
          </div>
          {readingExtra.length > 0 && (
            <div className="mt-6 rounded-2xl border border-ink-9/10 bg-white p-6 space-y-4">
              {readingExtra.map((p, i) => (
                <div key={i}>
                  <div className="text-xl leading-relaxed"><ClickableHanzi text={p.cn} /></div>
                  <div className="font-mono text-[11.5px] tracking-widest opacity-60 mt-1">{p.pinyin}</div>
                  <div className="mt-1 opacity-80 text-[13.5px]">{lang === "ar" ? p.ar : lang === "en" ? p.en : p.cn}</div>
                </div>
              ))}
            </div>
          )}
          <p className="mt-3 font-mono text-[11px] uppercase tracking-widest opacity-60">{c.lessonView.readingHint}</p>
        </div>
      </section>

      {dialogues.length > 0 && (
        <section className="bg-ink-1/60">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
            <div className="label-eyebrow mb-5">{c.lessonView.dialogues}</div>
            <div className="grid md:grid-cols-2 gap-5">
              {dialogues.map((dlg, di) => (
                <div key={di} className="rounded-2xl border border-ink-9/10 bg-ink-0 p-5 space-y-3">
                  {dlg.map((line, li) => (
                    <div key={li} className="border-l-2 border-accent ps-3">
                      <div className="text-lg leading-snug"><ClickableHanzi text={line.cn} /></div>
                      <div className="font-mono text-[11.5px] tracking-widest opacity-60">{line.pinyin}</div>
                      <div className="text-[13.5px] opacity-80 mt-0.5">{lang === "ar" ? line.ar : lang === "en" ? line.en : line.cn}</div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pb-16">
          <div className="label-eyebrow mb-4">{c.lessonView.exercises}</div>
          <div className="space-y-5">
            {exercisesAll.map((ex, i) => (
              <Exercise key={i} ex={ex} lang={lang} c={c} />
            ))}
          </div>
        </div>
      </section>

      <nav className="border-t border-ink-9/10">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-7 flex items-center justify-between gap-4">
          {prev ? (
            <Link to={`/lessons/${prev.id}`} className="btn-pill btn-light">
              ← {c.lessonView.prev}
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/lessons/${next.id}`} className="btn-pill btn-dark">
              {c.lessonView.next} →
            </Link>
          ) : (
            <Link to="/exam" className="btn-pill btn-accent">{c.exam.title} →</Link>
          )}
        </div>
      </nav>
    </PageShell>
  );
}
