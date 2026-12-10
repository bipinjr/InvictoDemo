"use client";
import { useEffect, useRef, useState } from "react";

// Opening logo moment, once per visit. Plays the Flow logo clip (public/videos/intro.mp4) if it exists;
// otherwise the logo spins in as a 3D cube in CSS. Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const MAX_MS = 6000;

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const [clip, setClip] = useState(false); // true once the Flow clip is actually playing
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    const fallback = setTimeout(() => setPhase((p) => (p === "in" && !clipRef.current ? "out" : p)), 2300);
    const cap = setTimeout(() => setPhase((p) => (p === "in" ? "out" : p)), MAX_MS);
    const skip = () => setPhase((p) => (p === "in" ? "out" : p));
    addEventListener("keydown", skip, { once: true });
    return () => { clearTimeout(fallback); clearTimeout(cap); removeEventListener("keydown", skip); };
  }, []);
  const clipRef = useRef(false);

  if (phase === "gone") return null;
  return (
      <div
        ref={ref}
        className={`intro${phase === "out" ? " out" : ""}${clip ? " clip" : ""}`}
        aria-hidden="true"
        onClick={() => setPhase("out")}
        onAnimationEnd={(e) => { if (e.animationName === "intro-out") { sessionStorage.setItem(KEY, "1"); setPhase("gone"); } }}
      >
        <video
          className="intro-video"
          src="/videos/intro.mp4"
          muted
          playsInline
          autoPlay
          onPlaying={() => { clipRef.current = true; setClip(true); }}
          onEnded={() => setPhase("out")}
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
        <div className="intro-mark">
          <span className="intro-cube"><img src="/logo.png" alt="" width="132" height="132" /></span>
          <span className="intro-word">{"INVICTO".split("").map((c, i) => <i key={i} style={{ "--i": i } as React.CSSProperties}>{c}</i>)}</span>
          <span className="intro-sub">Design Studio · Bengaluru</span>
        </div>
      </div>
  );
}
