import React, { useEffect, useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { VOCAB } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";
import { loadProgress, markVocabLearned, unmarkVocabLearned } from "@/lib/utils";

export default function Vocab() {
  const c = useContent();
  const { lang } = useLang();
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const [progress, setProgress] = useState(loadProgress());

  useEffect(() => { setProgress(loadProgress()); }, []);

  const learnedSet = useMemo(() => new Set(progress.learnedVocab), [progress]);

  const items = useMemo(() => {
    const text = q.trim().toLowerCase();
    return VOCAB.filter((v) => {
      if (filter === "learned" && !learnedSet.has(v.id)) return false;
      if (filter === "unlearned" && learnedSet.has(v.id)) return false;
      if (!text) return true;
      return [v.hanzi, v.pinyin, v.ar, v.en, v.type].some((x) => (x || "").toLowerCase().includes(text));
    });
  }, [q, filter, learnedSet]);

  const toggle = (v) => {
    const next = learnedSet.has(v.id) ? unmarkVocabLearned(v.id) : markVocabLearned(v.id);
    setProgress(next);
  };

  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.vocab.eyebrow} title={c.vocab.title} subtitle={c.vocab.subtitle} />
      <section>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-8 flex flex-col md:flex-row md:items-center gap-4 sticky top-16 bg-ink-0/85 backdrop-blur-md z-30 border-b border-ink-9/10">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={c.vocab.searchPlaceholder}
            className="grow px-4 py-3 rounded-full border border-ink-9/15 bg-white outline-none focus:border-ink-9"
          />
          <div className="inline-flex gap-1 font-mono text-[11px] tracking-widest uppercase">
            {[
              { id: "all",        label: c.vocab.filterAll },
              { id: "learned",    label: c.vocab.filterLearned },
              { id: "unlearned",  label: c.vocab.filterUnlearned },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-2 rounded-full border transition-colors ${
                  filter === f.id
                    ? "bg-ink-9 text-ink-0 border-ink-9"
                    : "border-ink-9/15 hover:bg-ink-1"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {items.map((v) => {
            const learned = learnedSet.has(v.id);
            return (
              <button
                key={v.id}
                onClick={() => toggle(v)}
                className={`text-start rounded-xl border p-4 transition-colors ${
                  learned ? "border-accent bg-accent/10" : "border-ink-9/10 bg-ink-1/40 hover:bg-ink-1"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-han text-3xl">{v.hanzi}</span>
                  <span className="font-mono text-[12px] tracking-wider opacity-70">{v.pinyin}</span>
                </div>
                <div className="mt-2 text-[14px]">{lang === "ar" ? v.ar : lang === "en" ? v.en : v.hanzi}</div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">{v.type}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {learned ? c.vocab.learned : "HSK 1"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        {items.length === 0 && (
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 pb-16 text-center opacity-70">
            {c.vocab.empty}
          </div>
        )}
      </section>
    </PageShell>
  );
}
