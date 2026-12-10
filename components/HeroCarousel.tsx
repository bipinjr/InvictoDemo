"use client";
import LazyVideo from "./LazyVideo";
import { useEffect, useState } from "react";
import Link from "next/link";
import { site, img, poster, withStyle, type StyleId } from "@/lib/site";

const DWELL = 9000; // ms each story stays before the next one

// Full-bleed cinematic hero. Stories advance by themselves (tabs fill like progress bars),
// pause while the visitor hovers or focuses them, and never auto-advance with reduced motion.
// Only the active story mounts its clip, so one video decodes at a time.
export default function HeroCarousel({ style }: { style: StyleId }) {
  const slides = site.heroSlides;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (paused || still) return;
    const t = setTimeout(() => setI((k) => (k + 1) % slides.length), DWELL);
    return () => clearTimeout(t);
  }, [i, paused, still, slides.length]);

  return (
    <section className="hero2" aria-roledescription="carousel" aria-label="Highlights"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((s, k) => (
        <div key={s.title} className={`hero2-media${k === i ? " on" : ""}`} aria-hidden="true">
          <img src={s.video ? poster(s.video) : img(s.img, 2000)} alt="" fetchPriority={k === 0 ? "high" : undefined} loading={k === 0 ? undefined : "lazy"} />
          {s.video && k === i ? <LazyVideo src={s.video} /> : null}
        </div>
      ))}

      <div className="hero2-body wrap">
        {slides.map((s, k) => {
          if (k !== i) return null;
          const href = s.href ? withStyle(s.href, style) : withStyle(`/?type=${encodeURIComponent(s.type!)}#visit`, style);
          const Title = k === 0 ? "h1" : "h2";
          return (
            <div key={s.title} className="hero2-copy" role="group" aria-roledescription="slide" aria-label={`${k + 1} of ${slides.length}`}>
              <Title className="hero2-title" aria-label={s.title}>
                {s.title.split(" ").map((w, n) => <span key={n} aria-hidden="true" style={{ "--i": n } as React.CSSProperties}><span>{w}</span></span>)}
              </Title>
              <div className="hero2-side">
                <p>{s.text}</p>
                <div className="hero2-ctas">
                  <Link className="btn btn-gold" href={href}>{s.cta}</Link>
                  {s.href !== "/studio" ? <Link className="btn btn-glass" href={withStyle("/studio", style)}>Try AI on my room</Link> : null}
                </div>
              </div>
            </div>
          );
        })}

        <div className="hero2-tabs" role="tablist" aria-label="Choose a story">
          {slides.map((s, k) => (
            <button key={s.title} type="button" role="tab" aria-selected={k === i} className={k === i ? (paused || still ? "on hold" : "on") : ""}
              style={{ "--dwell": `${DWELL}ms` } as React.CSSProperties} onClick={() => setI(k)}>
              <span className="hero2-tab-n">0{k + 1}</span>
              <span className="hero2-tab-l">{s.tab}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
