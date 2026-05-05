import React from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import ClickableHanzi from "@/components/WordPopover";
import Reveal from "@/components/Reveal";
import { LESSONS } from "@/data/hsk1";
import { useContent, useLang, pickLang } from "@/lib/i18n";

export default function Reading() {
  const c = useContent();
  const { lang } = useLang();
  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.reading.eyebrow} title={c.reading.title} subtitle={c.reading.subtitle} />
      <section>
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-12 space-y-8">
          {LESSONS.map((l, i) => (
            <Reveal key={l.id} delay={i * 30} className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="label-eyebrow mb-1">L{l.id} · {pickLang(l.title, lang)}</div>
                  <div className="font-display text-2xl">{pickLang(l.reading.title, lang)}</div>
                </div>
              </div>
              <div className="space-y-4">
                {l.reading.paragraphs.map((p, j) => (
                  <div key={j}>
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
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
