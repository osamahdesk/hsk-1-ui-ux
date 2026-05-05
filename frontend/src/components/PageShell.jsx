import React from "react";
import TopNav from "./TopNav";
import Footer from "./Footer";

export default function PageShell({ children, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div className={dark ? "bg-ink-9 text-ink-0 min-h-screen" : "bg-ink-0 text-ink-9 min-h-screen"}>
      <TopNav tone={tone} />
      <main>{children}</main>
      <Footer tone="dark" />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle, right }) {
  return (
    <section className="border-b border-current/10">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-14 md:py-20 flex flex-col md:flex-row md:items-end gap-6">
        <div className="grow">
          <div className="label-eyebrow mb-3">{eyebrow}</div>
          <h1 className="font-display text-[36px] md:text-[64px] leading-[1.02] tracking-tight">{title}</h1>
          {subtitle && <p className="mt-4 max-w-[60ch] opacity-70 text-[15px] md:text-[17px]">{subtitle}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
    </section>
  );
}
