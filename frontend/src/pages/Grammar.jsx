import React from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import ClickableHanzi from "@/components/WordPopover";
import { LESSONS } from "@/data/hsk1";
import { useContent, useLang, pickLang } from "@/lib/i18n";

export default function Grammar() {
  const c = useContent();
  const { lang } = useLang();
  return (
    <PageShell tone="dark">
      <PageHeader eyebrow={c.grammar.eyebrow} title={c.grammar.title} subtitle={c.grammar.subtitle} />
      <section>
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-12 space-y-8">
          {LESSONS.map((l, i) => (
            <Reveal key={l.id} delay={i * 30} className="rounded-2xl border border-white/10 p-6 bg-white/[0.03]">
              <div className="label-eyebrow text-ink-2 mb-1">L{l.id} · {pickLang(l.title, lang)}</div>
              <div className="space-y-5 mt-3">
                {l.grammar.map((g, j) => (
                  <div key={j} className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0">
                    <div className="font-display text-xl">{pickLang(g.title, lang)}</div>
                    <p className="mt-2 opacity-80 text-[14px] leading-relaxed">{pickLang(g.explain, lang)}</p>
                    <div className="mt-3 label-eyebrow text-ink-2">{c.grammar.examples}</div>
                    <div className="mt-2 space-y-2">
                      {g.examples.map((ex, k) => (
                        <div key={k} className="rounded-lg bg-ink-9 border border-white/10 p-3">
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
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
