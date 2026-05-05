import React, { useEffect, useState } from "react";
import PageShell, { PageHeader } from "@/components/PageShell";
import { LESSONS } from "@/data/hsk1";
import { useContent, useLang, pickLang } from "@/lib/i18n";
import { Pause, Play } from "lucide-react";

function speak(text) {
  if (!("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
    return true;
  } catch (_) {
    return false;
  }
}

export default function Listening() {
  const c = useContent();
  const { lang } = useLang();
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(null);

  useEffect(() => { setSupported("speechSynthesis" in window); }, []);

  const onPlay = (key, text) => {
    if (playing === key) {
      window.speechSynthesis?.cancel();
      setPlaying(null);
      return;
    }
    if (speak(text)) setPlaying(key);
  };

  return (
    <PageShell tone="light">
      <PageHeader eyebrow={c.listening.eyebrow} title={c.listening.title} subtitle={c.listening.subtitle} />
      <section>
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 py-10 space-y-6">
          {!supported && (
            <div className="rounded-xl border border-brick/30 bg-brick/10 p-4 text-[13.5px]">
              {c.listening.ttsUnavailable}
            </div>
          )}
          {LESSONS.map((l) => (
            <div key={l.id} className="rounded-2xl border border-ink-9/10 bg-ink-1/40 p-6">
              <div className="label-eyebrow mb-2">L{l.id} · {pickLang(l.title, lang)}</div>
              <div className="space-y-3">
                {l.reading.paragraphs.map((p, i) => {
                  const key = `${l.id}-${i}`;
                  return (
                    <div key={key} className="flex items-start gap-3 rounded-xl border border-ink-9/10 bg-white p-4">
                      <button
                        onClick={() => onPlay(key, p.cn)}
                        className="shrink-0 w-10 h-10 rounded-full bg-ink-9 text-ink-0 inline-flex items-center justify-center"
                        aria-label="play"
                        disabled={!supported}
                      >
                        {playing === key ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                      <div className="grow">
                        <div className="font-han text-2xl">{p.cn}</div>
                        <div className="font-mono text-[12px] tracking-widest opacity-60">{p.pinyin}</div>
                        <div className="opacity-80 text-[14px] mt-1">
                          {lang === "ar" ? p.ar : lang === "en" ? p.en : p.cn}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
