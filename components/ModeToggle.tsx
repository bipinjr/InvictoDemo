"use client";
import { useEffect, useState } from "react";

// Light / dark switch. The choice is saved; the first visit follows the phone or computer setting.
// layout.tsx sets data-mode before first paint, so there is no flash.
export default function ModeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  useEffect(() => setDark(document.documentElement.dataset.mode === "dark"), []);

  const flip = () => {
    const next = !dark;
    const apply = () => {
      document.documentElement.dataset.mode = next ? "dark" : "light";
      try { localStorage.setItem("invicto-mode", next ? "dark" : "light"); } catch {}
      setDark(next);
    };
    // circular wipe from the button where the browser supports it
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (d.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("mode-wipe");
      const t = d.startViewTransition(apply) as { ready: Promise<void>; finished: Promise<void> };
      t.ready.catch(() => {}); // the browser may skip the wipe; the mode still changes
      t.finished.catch(() => {}).finally(() => document.documentElement.classList.remove("mode-wipe"));
    } else apply();
  };

  return (
    <button type="button" className="mode-toggle" onClick={flip} aria-pressed={dark ?? false} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
      <span className="mode-track" aria-hidden="true">
        <span className="mode-knob">
          <svg viewBox="0 0 24 24" className="sun"><circle cx="12" cy="12" r="4.5" /><g strokeWidth="2" strokeLinecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></g></svg>
          <svg viewBox="0 0 24 24" className="moon"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
        </span>
      </span>
      <span className="mode-label">{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
