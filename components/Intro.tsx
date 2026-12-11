"use client";
import { useEffect, useRef, useState } from "react";

// Opening moment, once per visit. A code rebuild of the Flow logo clip (the clip itself was too soft):
// vector logo grows in, gold orbit ring, light sweep, then gold rays and a spark burst. Sharp at any size.
// Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const BURST_MS = 1500;
const MAX_MS = 3000;

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    const out = () => setPhase((p) => (p === "in" ? "out" : p));
    const cap = setTimeout(out, MAX_MS);
    addEventListener("keydown", out, { once: true });

    // Sparks: light dust, then one gold burst out of the logo. Cheap on purpose: one pre-blurred sprite
    // stamped with drawImage (no per-spark shadowBlur), ~140 sparks, capped resolution, stops when faded.
    const c = canvas.current!, x = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const W = (c.width = Math.round(innerWidth * dpr)), H = (c.height = Math.round(innerHeight * dpr));
    const cx = W / 2, cy = H / 2, R = Math.min(W, H) * 0.16;
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sx = sprite.getContext("2d")!, g = sx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,240,200,1)"); g.addColorStop(0.25, "rgba(255,210,120,.85)"); g.addColorStop(1, "rgba(255,180,60,0)");
    sx.fillStyle = g; sx.fillRect(0, 0, 32, 32);
    type P = { x: number; y: number; vx: number; vy: number; s: number; a: number; burst: boolean };
    const ps: P[] = Array.from({ length: 24 }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.2, vy: -Math.random() * 0.3, s: (Math.random() * 5 + 3) * dpr, a: Math.random() * 0.5 + 0.2, burst: false }));
    const t0 = performance.now();
    let burst = false, raf = 0;
    const tick = (t: number) => {
      if (!burst && t - t0 > BURST_MS) {
        burst = true;
        for (let i = 0; i < 140; i++) {
          const ang = Math.random() * Math.PI * 2, sp = (Math.random() ** 0.5) * 20 * dpr + 2;
          ps.push({ x: cx + Math.cos(ang) * R * 0.6, y: cy + Math.sin(ang) * R * 0.6, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, s: (Math.random() * 7 + 4) * dpr, a: 1, burst: true });
        }
      }
      x.clearRect(0, 0, W, H);
      x.globalCompositeOperation = "lighter";
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.burst) { p.vx *= 0.96; p.vy *= 0.96; p.a *= 0.985; }
        x.globalAlpha = p.a;
        x.drawImage(sprite, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
      if (t - t0 < MAX_MS + 1200) raf = requestAnimationFrame(tick);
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
