"use client";
import { useEffect, useState } from "react";

// Opening logo moment, once per visit: the sharp logo file animated in CSS (the Flow clip was too soft).
// with its own first frame shown instantly as a still so nothing doubles up while it loads.
// The wordmark sits below the logo. Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const MAX_MS = 3000;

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
      <img className="intro-logo" src="/logo.png" alt="" width="484" height="482" />
      <div className="intro-word">
        <span>{"INVICTO".split("").map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c}</i>)}</span>
        <small>Design Studio · Bengaluru</small>
      </div>
    </div>
  );
}
