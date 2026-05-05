import React from "react";
import { Link } from "react-router-dom";
import { useContent } from "@/lib/i18n";

export default function Footer({ tone = "dark" }) {
  const c = useContent();
  const dark = tone === "dark";
  return (
    <footer className={`relative ${dark ? "bg-ink-9 text-ink-0" : "bg-ink-0 text-ink-9"}`}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="font-display text-2xl">{c.shared.brand}</div>
          <p className="mt-3 text-[14px] opacity-75 max-w-md">{c.footer.tagline}</p>
        </div>
        <div>
          <div className="label-eyebrow mb-3">{c.footer.product}</div>
          <ul className="space-y-2 text-[14px]">
            {c.nav.keys.slice(0, 6).map((n) => (
              <li key={n.id}>
                <Link to={n.to} className="opacity-80 hover:opacity-100">
                  {c.nav.labels[n.id] || n.id}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="label-eyebrow mb-3">{c.footer.legal}</div>
          <p className="text-[12.5px] opacity-70 leading-relaxed">{c.footer.copyright}</p>
          <p className="mt-4 text-[11px] opacity-50 font-mono">{c.footer.built}</p>
        </div>
      </div>
      <div className={`border-t ${dark ? "border-white/10" : "border-ink-9/10"}`}>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-5 text-[11px] font-mono uppercase tracking-widest opacity-60 flex flex-wrap gap-3 justify-between">
          <span>© {new Date().getFullYear()} hsk-v1 · Osama Al-Huwaish</span>
          <span>HSK · 1</span>
        </div>
      </div>
    </footer>
  );
}
