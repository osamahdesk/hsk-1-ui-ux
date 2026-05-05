import React from "react";
import { useLang, LANGS } from "@/lib/i18n";

const LABELS = { ar: "AR", en: "EN", cn: "中" };

export default function LangToggle({ tone = "dark" }) {
  const { lang, setLang } = useLang();
  const baseBtn = tone === "dark"
    ? "border-ink-9 text-ink-9 hover:bg-ink-9 hover:text-ink-0"
    : "border-ink-0 text-ink-0 hover:bg-ink-0 hover:text-ink-9";

  return (
    <div className="inline-flex items-center gap-1 font-mono text-[11px] tracking-widest uppercase">
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={`px-2 py-1 rounded-full border transition-colors ${
            lang === code
              ? "bg-ink-9 text-ink-0 border-ink-9"
              : `bg-transparent ${baseBtn}`
          }`}
        >
          {LABELS[code]}
        </button>
      ))}
    </div>
  );
}
