"use client";
import { useEffect, useRef, useState } from "react";

// Opening logo moment, once per visit. One logo only: the Flow clip (public/videos/intro.mp4),
// with its own first frame shown instantly as a still so nothing doubles up while it loads.
// The wordmark sits below the logo. Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const WAIT_MS = 2500; // if the clip hasn't started by now (slow network), leave on the still
const MAX_MS = 6000;

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const playing = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    const out = () => setPhase((p) => (p === "in" ? "out" : p));
    const wait = setTimeout(() => { if (!playing.current) out(); }, WAIT_MS);
    const cap = setTimeout(out, MAX_MS);
    addEventListener("keydown", out, { once: true });
    return () => { clearTimeout(wait); clearTimeout(cap); removeEventListener("keydown", out); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`intro${phase === "out" ? " out" : ""}`}
      aria-hidden="true"
      onClick={() => setPhase("out")}
      onAnimationEnd={(e) => { if (e.animationName === "intro-out") { sessionStorage.setItem(KEY, "1"); setPhase("gone"); } }}
    >
      <img className="intro-still" src="/videos/intro.jpg" alt="" />
      <video
        className="intro-video"
        src="/videos/intro.mp4"
        muted
        playsInline
        autoPlay
        preload="auto"
        onPlaying={(e) => { playing.current = true; e.currentTarget.classList.add("on"); }}
        onEnded={() => setPhase("out")}
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
      <div className="intro-word">
        <span>{"INVICTO".split("").map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c}</i>)}</span>
        <small>Design Studio · Bengaluru</small>
      </div>
    </div>
  );
}
