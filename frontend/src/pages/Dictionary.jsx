import React, { useMemo, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { VOCAB } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";

export default function Dictionary() {
  const c = useContent();
  const { lang } = useLang();
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    const text = q.trim().toLowerCase();
    if (!text) return VOCAB;
    return VOCAB.filter((v) =>
      [v.hanzi, v.pinyin, v.ar, v.en, v.type].some((x) => (x || "").toLowerCase().includes(text))
    );
  }, [q]);

  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.dictionary.eyebrow} title={c.dictionary.title} subtitle={c.dictionary.subtitle} />
      <section>
        <div className="max-w-[1000px] mx-auto px-5 md:px-10 py-8">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={c.dictionary.placeholder}
            className="w-full px-5 py-4 rounded-full border border-ink-9/15 bg-white outline-none focus:border-ink-9 text-lg"
          />
          <div className="mt-2 font-mono text-[11px] tracking-widest uppercase opacity-60">
            {items.length} / {VOCAB.length}
          </div>
        </div>
        <div className="max-w-[1000px] mx-auto px-5 md:px-10 pb-14 grid sm:grid-cols-2 gap-3">
          {items.map((v) => (
            <div key={v.id} className="rounded-xl border border-ink-9/10 bg-ink-1/40 p-5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-han text-3xl">{v.hanzi}</span>
                <span className="font-mono text-[12px] tracking-wider opacity-70">{v.pinyin}</span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[14px]">
                <div>
                  <div className="label-eyebrow mb-1">AR</div>
                  <div>{v.ar}</div>
                </div>
                <div>
                  <div className="label-eyebrow mb-1">EN</div>
                  <div>{v.en}</div>
                </div>
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-widest opacity-60">
                {c.dictionary.partOfSpeech}: {v.type} · L{v.lesson}
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="col-span-full text-center opacity-70 py-10">{c.dictionary.empty}</div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
