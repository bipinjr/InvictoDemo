"use client";
import { useEffect, useState } from "react";

// Opening moment, once per visit. The logo animation is pre-rendered from the vector logo at 60fps
// (public/videos/intro-l.mp4 landscape, intro-p.mp4 portrait), so the browser only plays a video:
// hardware decoded, smooth on slow laptops, sharp at any size. Tap or any key skips. Off for reduced motion.
const KEY = "invicto-intro-seen";

export default function Intro() {
  const [phase, setPhase] = useState<"in" | "out" | "gone">("in");
  const [src, setSrc] = useState<string | null>(null);
  const out = () => setPhase((p) => (p === "in" ? "out" : p));

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return setPhase("gone");
    setSrc(matchMedia("(orientation: portrait)").matches ? "/videos/intro-p.mp4" : "/videos/intro-l.mp4");
    const cap = setTimeout(out, 5000); // slow network: never hold the page longer than this
    addEventListener("keydown", out, { once: true });
    return () => { clearTimeout(cap); removeEventListener("keydown", out); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      className={`intro${phase === "out" ? " out" : ""}`}
      aria-hidden="true"
      onClick={out}
      onAnimationEnd={(e) => { if (e.animationName === "intro-out") { sessionStorage.setItem(KEY, "1"); setPhase("gone"); } }}
    >
      {src && (
        <video
          src={src}
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onTimeUpdate={(e) => { const v = e.currentTarget; if (v.duration && v.currentTime > v.duration - 0.45) out(); }}
          onEnded={out}
          onError={out}
        />
      )}
    </div>
  );
}
