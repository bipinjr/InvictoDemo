"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Item = { href: string; label: string };

// Phone and tablet menu: full-screen sheet, closes on link tap, Escape, or the close button.
export default function MobileMenu({ items, call, whatsapp, book }: { items: Item[]; call: Item; whatsapp: string; book: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [open]);
  const close = () => setOpen(false);

  return (
    <>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <div id="mobile-menu" className={`menu-sheet${open ? " open" : ""}`} hidden={!open}>
        <nav aria-label="Main">
          {items.map((it, i) => (
            <Link key={it.href} href={it.href} onClick={close} style={{ "--i": i } as React.CSSProperties}>{it.label}</Link>
          ))}
        </nav>
        <div className="menu-actions">
          <Link className="btn btn-gold" href={book} onClick={close}>Book a free home visit</Link>
          <a className="btn btn-glass" href={`tel:${call.href}`}>Call {call.label}</a>
          <a className="btn btn-glass" href={whatsapp}>WhatsApp us</a>
        </div>
      </div>
    </>
  );
}
