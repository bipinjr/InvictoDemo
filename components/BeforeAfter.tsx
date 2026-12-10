"use client";
import { useEffect, useRef, useState } from "react";

// Native range input drives the split, so keyboard and touch work for free.
// `hint` plays one short sweep the first time the slider scrolls into view, so people see it moves.
export default function BeforeAfter({ before, after, beforeLabel = "Before", afterLabel = "After", alt, hint }: {
  before: string; after: string; beforeLabel?: string; afterLabel?: string; alt: string; hint?: boolean;
}) {
  const [pos, setPos] = useState(50);
  const [sweep, setSweep] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hint || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSweep(true); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [hint]);

  return (
    <div
      ref={ref}
      className={`ba${sweep ? " ba-sweep" : ""}`}
      style={{ "--pos": `${pos}%` } as React.CSSProperties}
      onAnimationEnd={() => setSweep(false)}
      onPointerDown={() => setSweep(false)}
    >
      <img src={before} alt={`${alt}, ${beforeLabel.toLowerCase()}`} loading="lazy" />
      <img className="ba-after" src={after} alt={`${alt}, ${afterLabel.toLowerCase()}`} loading="lazy" />
      <span className="ba-line" aria-hidden="true">
        <span className="ba-knob">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6" /></svg>
        </span>
      </span>
      <span className="ba-tag l" aria-hidden="true">{beforeLabel}</span>
      <span className="ba-tag r" aria-hidden="true">{afterLabel}</span>
      <input
        type="range" min={0} max={100} value={pos}
        onChange={(e) => setPos(+e.target.value)}
        aria-label="Drag to compare before and after"
        aria-valuetext={`${pos}% before shown`}
      />
    </div>
  );
}
