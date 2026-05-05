import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageShell, { PageHeader } from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { useContent, pickLang, useLang } from "@/lib/i18n";
import { LESSONS, VOCAB } from "@/data/hsk1";
import { loadProgress, resetProgress } from "@/lib/utils";

export default function Learn() {
  const c = useContent();
  const { lang } = useLang();
  const [p, setP] = useState(loadProgress());

  useEffect(() => { setP(loadProgress()); }, []);

  const lessonsDone = Object.values(p.lessons).filter((l) => l.status === "done").length;
  const learned = p.learnedVocab.length;
  const totalLessons = LESSONS.length;
  const totalVocab = VOCAB.length;
  const completion = Math.round(((lessonsDone / totalLessons) * 0.5 + (learned / totalVocab) * 0.5) * 100);
  const bestExam = p.examScores.reduce((m, s) => Math.max(m, s.score), 0);

  const onReset = () => {
    if (window.confirm(c.dashboard.resetConfirm)) {
      resetProgress();
      setP(loadProgress());
    }
  };

  const stats = [
    { label: c.dashboard.progress, value: `${completion}%` },
    { label: c.dashboard.learnedWords, value: `${learned}/${totalVocab}` },
    { label: c.dashboard.lessonsDone, value: `${lessonsDone}/${totalLessons}` },
    { label: c.dashboard.examScore, value: bestExam ? `${bestExam}%` : "—" },
  ];

  const cards = [
    { title: c.dashboard.cards.lessons,    to: "/lessons",    accent: true },
    { title: c.dashboard.cards.study,      to: "/study",      accent: true },
    { title: c.dashboard.cards.vocab,      to: "/vocab" },
    { title: c.dashboard.cards.flashcards, to: "/flashcards" },
    { title: c.dashboard.cards.reading,    to: "/reading" },
    { title: c.dashboard.cards.exercises,  to: "/exercises" },
    { title: c.dashboard.cards.exam,       to: "/exam" },
  ];

  return (
    <PageShell tone="light">
      <PageHeader
        eyebrow={c.dashboard.eyebrow}
        title={c.dashboard.title}
        subtitle={c.dashboard.subtitle}
        right={
          <button onClick={onReset} className="btn-pill btn-ghost">
            {c.dashboard.reset}
          </button>
        }
      />
      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s) => (
            <Reveal key={s.label} className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
              <div className="label-eyebrow mb-2">{s.label}</div>
              <div className="num-display text-4xl">{s.value}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pb-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 40}>
              <Link
                to={card.to}
                className={`block rounded-2xl border p-7 transition-colors ${
                  card.accent
                    ? "border-ink-9 bg-ink-9 text-ink-0 hover:bg-black"
                    : "border-ink-9/10 bg-ink-1/40 hover:bg-ink-1"
                }`}
              >
                <div className="font-display text-2xl">{card.title}</div>
                <div className="mt-4 font-mono text-[11px] uppercase tracking-widest opacity-70">→</div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink-9 text-ink-0">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-12">
          <div className="label-eyebrow text-ink-2 mb-4">{c.lessonsList.title}</div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {LESSONS.slice(0, 6).map((l) => {
              const status = p.lessons[l.id]?.status;
              return (
                <Link
                  key={l.id}
                  to={`/lessons/${l.id}`}
                  className="block rounded-xl border border-white/10 p-5 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[11px] tracking-widest uppercase opacity-70">
                      {String(l.id).padStart(2, "0")}
                    </span>
                    {status === "done" && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                        {c.lessonView.doneState}
                      </span>
                    )}
                  </div>
                  <div className="font-display text-xl">{pickLang(l.title, lang)}</div>
                  <div className="mt-3 text-[12px] opacity-70 font-mono uppercase tracking-widest">
                    {l.vocabIds.length} {c.lessonsList.vocabCount} · {l.exercises.length} {c.lessonsList.exercisesCount}
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-6">
            <Link to="/lessons" className="btn-pill btn-accent">{c.lessonsList.title}</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
