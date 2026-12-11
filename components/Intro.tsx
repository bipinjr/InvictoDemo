"use client";
import { useEffect, useState } from "react";

// Opening moment, once per visit: a code rebuild of the Flow logo clip, played as one continuous take.
// Every moving layer animates only transform/opacity, so the browser runs it on the GPU compositor and it
// stays smooth even while the page loads underneath. No canvas, no per-frame JavaScript.
// Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const MAX_MS = 3300;

// Fixed-seed random so server and client render the same sparks.
function sparks(seed: number, n: number, minR: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, () => {
    const a = rnd() * Math.PI * 2, r = minR + Math.sqrt(rnd()) * (100 - minR);
    return { x: +(Math.cos(a) * r).toFixed(1), y: +(Math.sin(a) * r).toFixed(1), r: +(0.35 + rnd() * 0.9).toFixed(2), o: +(0.45 + rnd() * 0.55).toFixed(2) };
  });
}
const NEAR = sparks(7, 70, 10), FAR = sparks(19, 60, 30), DUST = sparks(41, 34, 0);

function Burst({ dots, className }: { dots: ReturnType<typeof sparks>; className: string }) {
  const id = `g-${className.replace(/\W+/g, "-")}`; // url(#id) breaks on spaces
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#fff6dc" />
          <stop offset=".35" stopColor="#ffd27a" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffb43c" stopOpacity="0" />
        </radialGradient>
      </defs>
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} opacity={d.o} fill={`url(#${id})`} />)}
    </svg>
  );
}

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    const out = () => setPhase((p) => (p === "in" ? "out" : p));
    const cap = setTimeout(out, MAX_MS);
    addEventListener("keydown", out, { once: true });
    return () => { clearTimeout(cap); removeEventListener("keydown", out); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`intro${phase === "out" ? " out" : ""}`}
      aria-hidden="true"
      onClick={() => setPhase("out")}
      onAnimationEnd={(e) => { if (e.animationName === "intro-out") { sessionStorage.setItem(KEY, "1"); setPhase("gone"); } }}
    >
      <div className="intro-scene">
        <Burst dots={DUST} className="intro-dust" />
        <div className="intro-rays" />
        <Burst dots={FAR} className="intro-burst far" />
        <Burst dots={NEAR} className="intro-burst near" />
        <div className="intro-ring"><i /></div>
        <div className="intro-mark">
          <img src="/logo.svg" alt="" fetchPriority="high" decoding="sync" />
          <span className="intro-shine"><i /></span>
        </div>
      </div>
    </div>
  );
}
