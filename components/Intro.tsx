"use client";
import { useEffect, useRef, useState } from "react";

// Opening moment, once per visit. A code rebuild of the Flow logo clip (the clip itself was too soft):
// vector logo grows in, gold orbit ring, light sweep, then gold rays and a spark burst. Sharp at any size.
// Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const BURST_MS = 2300;
const MAX_MS = 4300;

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    const out = () => setPhase((p) => (p === "in" ? "out" : p));
    const cap = setTimeout(out, MAX_MS);
    addEventListener("keydown", out, { once: true });

    // Sparks: slow dust from the start, a burst of gold out of the logo at BURST_MS.
    const c = canvas.current!, x = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.16;
    type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; burst: boolean };
    const ps: P[] = Array.from({ length: 45 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.2, vy: -Math.random() * 0.3, r: (Math.random() * 1.6 + 0.6) * dpr, a: Math.random() * 0.5, burst: false }));
    const t0 = performance.now();
    let burst = false, raf = 0;
    const tick = (t: number) => {
      if (!burst && t - t0 > BURST_MS) {
        burst = true;
        for (let i = 0; i < 420; i++) {
          const ang = Math.random() * Math.PI * 2, sp = (Math.random() ** 0.5) * 24 * dpr + 2;
          ps.push({ x: cx + Math.cos(ang) * R * 0.6, y: cy + Math.sin(ang) * R * 0.6, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, r: (Math.random() * 2.2 + 0.8) * dpr, a: 1, burst: true });
        }
      }
      x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.burst) { p.vx *= 0.965; p.vy *= 0.965; p.a *= 0.992; }
        x.fillStyle = `rgba(255, 214, 130, ${p.a})`;
        x.shadowColor = "rgba(255, 190, 80, .9)";
        x.shadowBlur = 8 * dpr;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { clearTimeout(cap); removeEventListener("keydown", out); cancelAnimationFrame(raf); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`intro${phase === "out" ? " out" : ""}`}
      aria-hidden="true"
      onClick={() => setPhase("out")}
      onAnimationEnd={(e) => { if (e.animationName === "intro-out") { sessionStorage.setItem(KEY, "1"); setPhase("gone"); } }}
    >
      <div className="intro-rays" />
      <canvas ref={canvas} className="intro-sparks" />
      <svg className="intro-orbit" viewBox="-100 -40 200 80"><ellipse rx="96" ry="30" pathLength="1" /></svg>
      <div className="intro-mark">
        <img src="/logo.svg" alt="" />
        <span className="intro-shine" />
      </div>
    </div>
  );
}
