import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useContent } from "@/lib/i18n";

/**
 * Scroll-scrubbed hero video.
 * - Maps section scroll progress (0..1) to video.currentTime via smooth easing.
 * - Falls back to autoplay loop on (prefers-reduced-motion: reduce) or if scroll
 *   measurement is unavailable.
 * - Mobile-safe: video has playsInline + muted; loaded as metadata to avoid
 *   blocking first paint.
 */
export default function ScrollHero() {
  const c = useContent();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const bgRef = useRef(null);
  const targetTimeRef = useRef(0);
  const rafRef = useRef(0);
  const [duration, setDuration] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [progress, setProgress] = useState(0);

  const onLoaded = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!isNaN(v.duration) && isFinite(v.duration) && v.duration > 0) {
      setDuration(v.duration);
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setReduced(!!reducedMotion);
  }, []);

  useEffect(() => {
    if (reduced) {
      const v = videoRef.current;
      const bg = bgRef.current;
      try { v && v.play && v.play().catch(() => {}); } catch (_) {}
      try { bg && bg.play && bg.play().catch(() => {}); } catch (_) {}
      return;
    }

    if (!duration) return;

    const tick = () => {
      const video = videoRef.current;
      const bg = bgRef.current;
      if (!video || !video.duration || isNaN(video.duration)) {
        rafRef.current = 0;
        return;
      }
      const cur = video.currentTime;
      const target = targetTimeRef.current;
      const delta = target - cur;
      if (Math.abs(delta) < 0.02) {
        try { video.currentTime = target; } catch (_) {}
        if (bg) { try { bg.currentTime = target; } catch (_) {} }
        rafRef.current = 0;
        return;
      }
      const next = cur + delta * 0.2;
      try { video.currentTime = next; } catch (_) {}
      if (bg) { try { bg.currentTime = next; } catch (_) {} }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const offset = -rect.top;
      const p = Math.max(0, Math.min(1, offset / total));
      setProgress(p);
      targetTimeRef.current = p * duration;
      if (!rafRef.current) rafRef.current = requestAnimationFrame(tick);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [duration, reduced]);

  return (
    <section ref={sectionRef} className="relative w-full" style={{ height: "260vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink-9 text-ink-0">
        <video
          ref={bgRef}
          className="absolute inset-0 w-full h-full object-cover hero-video-soft"
          src={c.shared.videoSrc}
          muted
          loop={reduced}
          playsInline
          autoPlay={reduced}
          preload="metadata"
          aria-hidden="true"
        />
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover hero-video-layer"
          src={c.shared.videoSrc}
          muted
          loop={reduced}
          playsInline
          autoPlay={reduced}
          preload="metadata"
          onLoadedMetadata={onLoaded}
          onLoadedData={onLoaded}
          poster=""
        />
        <div className="hero-glass-veil" />
        <div className="hero-scanlines" />

        <div className="relative z-10 h-full flex flex-col">
          <div className="grow flex items-end">
            <div className="max-w-[1400px] mx-auto px-5 md:px-10 pb-14 md:pb-24 w-full">
              <div className="label-eyebrow text-ink-2 mb-4">{c.hero.eyebrow}</div>
              <h1 className="font-display text-[44px] md:text-[88px] leading-[1.02] tracking-tight max-w-[14ch]">
                {c.hero.titlePre}{" "}
                <span className="font-serif-italic text-accent">{c.hero.titleEm}</span>{" "}
                {c.hero.titlePost}
              </h1>
              <p className="mt-5 max-w-[58ch] text-[15px] md:text-[17px] text-ink-2 leading-relaxed">
                {c.hero.lede}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/learn" className="btn-pill btn-accent">{c.hero.ctaPrimary}</Link>
                <Link to="/vocab" className="btn-pill border border-ink-2 text-ink-0 hover:bg-ink-0 hover:text-ink-9">
                  {c.hero.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-4 flex items-center gap-4 overflow-x-auto">
              <span className="label-eyebrow shrink-0 text-ink-2">{c.hero.cuesEyebrow}</span>
              <div className="flex items-center gap-2">
                {c.hero.cues.map((cue, i) => {
                  const segment = 1 / c.hero.cues.length;
                  const active = progress >= i * segment && progress < (i + 1) * segment;
                  return (
                    <span
                      key={i}
                      className={`chip transition-colors ${active ? "text-accent border-accent" : "text-ink-2 border-white/30"}`}
                    >
                      {String(i + 1).padStart(2, "0")} · {cue}
                    </span>
                  );
                })}
              </div>
              <span className="ms-auto label-eyebrow text-ink-2 shrink-0">{c.hero.hint}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
