import React, { useEffect, useRef, useState } from "react";
import { findByHanzi } from "@/data/hsk1";
import { useContent, useLang } from "@/lib/i18n";

/**
 * Renders a string of CJK characters where each Han character is clickable.
 * On click, shows a small popover with pinyin + AR/EN gloss.
 * Non-Han characters render as plain text.
 */
const HAN_RE = /\p{Script=Han}/u;

export default function ClickableHanzi({ text, className = "" }) {
  const c = useContent();
  const { lang } = useLang();
  const [active, setActive] = useState(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    function onAway(e) {
      if (!wrapRef.current?.contains(e.target)) setActive(null);
    }
    document.addEventListener("mousedown", onAway);
    return () => document.removeEventListener("mousedown", onAway);
  }, []);

  const tokens = Array.from(text || "");

  return (
    <span ref={wrapRef} className={`relative inline ${className}`}>
      {tokens.map((ch, idx) => {
        if (!HAN_RE.test(ch)) return <span key={idx}>{ch}</span>;
        const entry = findByHanzi(ch);
        const id = `${idx}-${ch}`;
        return (
          <span
            key={id}
            role="button"
            tabIndex={0}
            className="hanzi-token font-han"
            onClick={() => setActive((v) => (v === id ? null : id))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive((v) => (v === id ? null : id));
              }
            }}
          >
            {ch}
            {active === id && (
              <span
                className="popover-card font-body text-[13px] leading-snug"
                style={{ left: 0, top: "120%" }}
                onClick={(e) => e.stopPropagation()}
              >
                <span className="block font-han text-2xl mb-1">{ch}</span>
                {entry ? (
                  <>
                    <span className="block label-eyebrow text-ink-2 mb-1">{entry.pinyin}</span>
                    <span className="block">
                      {lang === "ar" ? entry.ar : lang === "en" ? entry.en : entry.hanzi}
                    </span>
                    <span className="block opacity-60 mt-1 text-[11px] uppercase tracking-widest">
                      {entry.type}
                    </span>
                  </>
                ) : (
                  <span className="opacity-70">{c.dictionary.empty}</span>
                )}
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
