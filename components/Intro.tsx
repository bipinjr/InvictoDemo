"use client";
import { useEffect, useRef, useState } from "react";

// Opening moment, once per visit: the Flow logo clip, full screen, as uploaded (1080p, watermark removed).
// Its first frame shows instantly as a still while the clip loads. Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";
const WAIT_MS = 2500; // clip not playing by then (slow network): skip rather than hold visitors
const MAX_MS = 6000;

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const playing = useRef(false);
  const [load, setLoad] = useState(false); // mount the 3.5 MB clip only when the intro really plays

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    setLoad(true);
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
      {load ? <video
        className="intro-video"
        src="/videos/intro.mp4"
        muted
        playsInline
        autoPlay
        preload="auto"
        onPlaying={(e) => { playing.current = true; e.currentTarget.classList.add("on"); }}
        onEnded={() => setPhase("out")}
        onError={(e) => (e.currentTarget.style.display = "none")}
      /> : null}
    </div>
  );
}
