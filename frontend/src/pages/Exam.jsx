import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { VOCAB } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";
import { pushExamScore, shuffle } from "@/lib/utils";

const N_QUESTIONS = 20;

function buildExam(lang, seed) {
  const pool = shuffle(VOCAB, seed).slice(0, N_QUESTIONS);
  return pool.map((target, idx) => {
    const decoys = shuffle(VOCAB.filter((v) => v.id !== target.id), seed + idx + 1).slice(0, 3);
    const options = shuffle([target, ...decoys], seed + 100 + idx).map((v) => ({
      id: v.id,
      label: lang === "ar" ? v.ar : lang === "en" ? v.en : v.hanzi,
      hanzi: v.hanzi,
    }));
    return {
      promptHanzi: target.hanzi,
      promptPinyin: target.pinyin,
      answer: target.id,
      options,
    };
  });
}

export default function Exam() {
  const c = useContent();
  const { lang } = useLang();
  const [phase, setPhase] = useState("idle");
  const [seed, setSeed] = useState(() => Date.now());
  const [answers, setAnswers] = useState({});
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState(null);

  const questions = useMemo(() => buildExam(lang, seed), [lang, seed]);
  const q = questions[idx];

  const start = () => { setPhase("running"); setAnswers({}); setIdx(0); setResult(null); setSeed(Date.now()); };
  const submit = () => {
    let correct = 0;
    questions.forEach((qq) => { if (answers[qq.answer.toString()] === qq.answer || answers[qq.promptHanzi] === qq.answer) correct += 1; });
    // simpler logic: read directly from answers map indexed by question position
    correct = 0;
    questions.forEach((qq, i2) => { if (answers[i2] === qq.answer) correct += 1; });
    const score = Math.round((correct / questions.length) * 100);
    pushExamScore(score);
    setResult({ correct, total: questions.length, score });
    setPhase("result");
  };

  return (
    <PageShell tone="dark">
      <PageHeader eyebrow={c.exam.eyebrow} title={c.exam.title} subtitle={c.exam.subtitle}
        right={phase === "idle" ? <button onClick={start} className="btn-pill btn-accent">{c.exam.start}</button> : null}
      />

      {phase === "idle" && (
        <section>
          <div className="max-w-[900px] mx-auto px-5 md:px-10 py-12 text-center">
            <div className="num-display text-7xl">{N_QUESTIONS}</div>
            <div className="mt-2 label-eyebrow text-ink-2">{c.exam.title}</div>
            <button onClick={start} className="mt-6 btn-pill btn-accent">{c.exam.start}</button>
          </div>
        </section>
      )}

      {phase === "running" && q && (
        <section>
          <div className="max-w-[900px] mx-auto px-5 md:px-10 py-10">
            <div className="flex items-center justify-between mb-4">
              <div className="label-eyebrow text-ink-2">{c.exam.questionN} {idx + 1} {c.exam.of} {questions.length}</div>
              <div className="font-mono text-[11px] tracking-widest uppercase opacity-70">
                {Object.keys(answers).length} / {questions.length}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 p-8 bg-white/[0.03] text-center">
              <div className="font-han text-7xl">{q.promptHanzi}</div>
              <div className="mt-2 font-mono text-sm tracking-widest opacity-70">{q.promptPinyin}</div>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {q.options.map((o) => {
                const picked = answers[idx] === o.id;
                return (
                  <button
                    key={o.id}
                    onClick={() => setAnswers((a) => ({ ...a, [idx]: o.id }))}
                    className={`px-4 py-3 rounded-lg border text-start ${
                      picked ? "border-accent bg-accent/10" : "border-white/15 hover:bg-white/[0.04]"
                    }`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-7 flex items-center justify-between">
              <button
                disabled={idx === 0}
                onClick={() => setIdx((v) => Math.max(0, v - 1))}
                className="btn-pill btn-ghost disabled:opacity-30"
              >← {c.lessonView.prev}</button>
              {idx < questions.length - 1 ? (
                <button onClick={() => setIdx((v) => v + 1)} className="btn-pill btn-light">{c.exercises.next} →</button>
              ) : (
                <button onClick={submit} className="btn-pill btn-accent">{c.exam.submit}</button>
              )}
            </div>
          </div>
        </section>
      )}

      {phase === "result" && result && (
        <section>
          <div className="max-w-[900px] mx-auto px-5 md:px-10 py-12 text-center">
            <div className="label-eyebrow text-ink-2 mb-2">{c.exam.result}</div>
            <div className="num-display text-7xl">{result.score}%</div>
            <div className="mt-2 opacity-80">{result.correct} / {result.total}</div>
            <button onClick={start} className="mt-6 btn-pill btn-accent">{c.exam.again}</button>
          </div>
        </section>
      )}
    </PageShell>
  );
}
