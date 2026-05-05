import React from "react";
import { Link } from "react-router-dom";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import ScrollHero from "@/components/ScrollHero";
import Reveal from "@/components/Reveal";
import { useContent } from "@/lib/i18n";
import { ArrowUpRight } from "lucide-react";

export default function Landing() {
  const c = useContent();
  return (
    <div className="bg-ink-0 text-ink-9 min-h-screen">
      <TopNav tone="dark" />
      <ScrollHero />

      <section id="features" className="bg-ink-0 text-ink-9 relative">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-32">
          <div className="flex flex-col md:flex-row md:items-end gap-8 mb-12">
            <Reveal>
              <div className="label-eyebrow mb-3">{c.landing.featuresEyebrow}</div>
              <h2 className="font-display text-[34px] md:text-[58px] leading-[1.04] tracking-tight max-w-[18ch]">
                {c.landing.featuresTitle}
              </h2>
            </Reveal>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.landing.features.map((f, i) => (
              <Reveal
                key={f.id}
                delay={i * 60}
                className="rounded-2xl border border-ink-9/10 bg-ink-1/50 p-6 hover:bg-ink-1 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="font-display text-2xl tracking-tight">{f.title}</div>
                  <span className="dot-accent shrink-0 mt-2" />
                </div>
                <p className="mt-3 text-[14.5px] opacity-75 leading-relaxed">{f.desc}</p>
                <Link
                  to={c.nav.keys.find((k) => k.id === f.id)?.to || "/learn"}
                  className="mt-5 inline-flex items-center gap-1 font-mono text-[12px] tracking-widest uppercase hover:text-brick"
                >
                  {c.common.open} <ArrowUpRight size={14} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-9 text-ink-0">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 md:py-28 flex flex-col md:flex-row md:items-center gap-8">
          <div className="grow">
            <div className="label-eyebrow text-ink-2 mb-3">HSK · 1</div>
            <h2 className="font-display text-[32px] md:text-[52px] leading-[1.05] tracking-tight">
              {c.landing.ctaTitle}
            </h2>
            <p className="mt-3 max-w-[55ch] opacity-75">{c.landing.ctaSubtitle}</p>
          </div>
          <Link to="/lessons/1" className="btn-pill btn-accent self-start md:self-auto">
            {c.landing.ctaButton}
          </Link>
        </div>
      </section>

      <Footer tone="dark" />
    </div>
  );
}
