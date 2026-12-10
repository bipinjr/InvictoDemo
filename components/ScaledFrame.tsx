"use client";
import { useEffect, useRef } from "react";

// Renders a 1280px-wide live page scaled to fit its card.
export default function ScaledFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--k", String(e.contentRect.width / 1280)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="dir-frame" ref={box}>
      <iframe src={src} title={title} loading="lazy" tabIndex={-1} />
    </div>
  );
}
