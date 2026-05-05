import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { LESSONS } from "@/data/hsk1";
import { useContent, useLang, pickLang } from "@/lib/i18n";
import { shuffle } from "@/lib/utils";

export default function Exercises() {
  const c = useContent();
  const { lang } = useLang();
  const all = useMemo(() => {
    const list = [];
    LESSONS.forEach((l) => {
      l.exercises.forEach((ex) => list.push({ ...ex, lessonId: l.id, lessonTitle: l.title }));
    });
    return shuffle(list, 7777);
  }, []);

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [done, setDone] = useState(false);
  const ex = all[i];

  if (done || !ex) {
    return (
      <PageShell tone="light">
        <PageHeader eyebrow={c.exercises.eyebrow} title={c.exercises.finish} subtitle={c.exercises.subtitle} />
        <section>
          <div className="max-w-[800px] mx-auto px-5 md:px-10 py-12 text-center">
            <div className="num-display text-7xl">{score.correct}/{score.total}</div>
            <div className="mt-2 label-eyebrow">{c.exercises.score}</div>
            <button
              onClick={() => { setI(0); setPicked(null); setRevealed(false); setScore({ correct: 0, total: 0 }); setDone(false); }}
              className="mt-6 btn-pill btn-accent"
            >
              {c.exercises.restart}
            </button>
          </div>
        </section>
      </PageShell>
    );
  }

  const check = (chosen, isCorrect) => {
    setPicked(chosen);
    setRevealed(true);
    setScore((s) => ({ correct: s.correct + (isCorrect ? 1 : 0), total: s.total + 1 }));
  };

  const next = () => {
    setPicked(null);
    setRevealed(false);
    if (i + 1 >= all.length) { setDone(true); return; }
    setI((v) => v + 1);
  };

  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.exercises.eyebrow} title={c.exercises.title} subtitle={c.exercises.subtitle} />
      <section>
        <div className="max-w-[900px] mx-auto px-5 md:px-10 py-10">
          <div className="flex items-center justify-between mb-4">
            <div className="label-eyebrow">L{ex.lessonId} · {pickLang(ex.lessonTitle, lang)}</div>
            <div className="font-mono text-[12px] tracking-widest uppercase">
              {i + 1} / {all.length} · {score.correct}/{score.total}
            </div>
          </div>

          {ex.type === "mcq" && (
            <div className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6">
              <div className="font-display text-xl">{pickLang(ex.question, lang)}</div>
              <div className="mt-4 grid sm:grid-cols-3 gap-3">
                {ex.options.map((o) => {
                  const isCorrect = revealed && o.id === ex.answer;
                  const isWrong = revealed && picked === o.id && o.id !== ex.answer;
                  return (
                    <button
                      key={o.id}
                      onClick={() => !revealed && check(o.id, o.id === ex.answer)}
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
            </div>
          )}

          {ex.type === "fill" && (
            <div className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6">
              <div className="font-display text-xl font-han">{ex.sentence.cn} <span className="opacity-60 font-mono text-sm">— {ex.sentence.pinyin}</span></div>
              <div className="mt-2 opacity-70 text-[13.5px]">{pickLang(ex.prompt, lang)}</div>
              <div className="mt-4 flex flex-wrap gap-3">
                {ex.options.map((o) => {
                  const isCorrect = revealed && o === ex.answer;
                  const isWrong = revealed && picked === o && o !== ex.answer;
                  return (
                    <button
                      key={o}
                      onClick={() => !revealed && check(o, o === ex.answer)}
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
            </div>
          )}

          {(ex.type === "match" || ex.type === "reorder") && (
            <div className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6">
              <div className="font-display text-lg">{pickLang(ex.prompt, lang)}</div>
              <div className="mt-3 opacity-70 text-[13.5px] font-mono uppercase tracking-widest">
                {c.common.skipped}
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            {revealed ? (
              <span className="font-mono text-[12px] uppercase tracking-widest">
                {picked === ex.answer ? c.exercises.correct : c.exercises.wrong}
              </span>
            ) : <span />}
            <button onClick={next} className="ms-auto btn-pill btn-dark">{c.exercises.next} →</button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
