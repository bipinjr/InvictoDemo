"use client";
import { useState } from "react";
import { site } from "@/lib/site";

// One big quote at a time, like Ebco's testimonial block.
export default function Testimonials() {
  const [i, setI] = useState(0);
  const n = site.testimonials.length;
  const t = site.testimonials[i];
  const pad = (k: number) => String(k).padStart(2, "0");
  return (
    <div className="tq">
      <figure aria-live="polite">
        <blockquote>“{t.quote}”</blockquote>
        <figcaption><b>{t.name}</b>{t.project}</figcaption>
      </figure>
      <div className="tq-nav">
        <span className="tq-count">{pad(i + 1)} / {pad(n)}</span>
        <button type="button" className="round" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous review">‹</button>
        <button type="button" className="round" onClick={() => setI((i + 1) % n)} aria-label="Next review">›</button>
      </div>
    </div>
  );
}
