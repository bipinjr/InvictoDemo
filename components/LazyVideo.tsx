"use client";
import { useEffect, useRef, useState } from "react";

// Flow clip that never shows loading. The still underneath is the clip's own first frame (poster()).
// 1. Starts downloading the whole clip about a screen and a half before it scrolls into view.
// 2. Plays only while it is actually on screen, so only one or two clips decode at a time.
// 3. Fades in only once it can play to the end without buffering.
// Missing file: stays hidden and the still shows. Reduced motion: never loads.
export default function LazyVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const load = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !v.src) { v.preload = "auto"; v.src = src; v.load(); }
    }, { rootMargin: "150% 0px 150% 0px" });
    const play = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!v.src) v.src = src; v.play().catch(() => {}); } else v.pause();
    }, { threshold: 0.05 });
    load.observe(v);
    play.observe(v);
    return () => { load.disconnect(); play.disconnect(); };
  }, [src]);
  return (
    <video
      ref={ref}
      className={`lv${ready ? " ready" : ""}${className ? " " + className : ""}`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onCanPlayThrough={() => setReady(true)}
      onError={(e) => (e.currentTarget.style.display = "none")}
    />
  );
}
