"use client";
import { useState } from "react";
import { site } from "@/lib/site";

// The single lead form (audit: one form, not two). Demo: confirms and offers a prefilled WhatsApp.
// Phase 2: POST to an API route that writes to a sheet/CRM and alerts the studio.
export default function LeadForm({ defaultType = "" }: { defaultType?: string }) {
  const [sent, setSent] = useState<{ name: string; phone: string; msg: string } | null>(null);
  const [phoneErr, setPhoneErr] = useState("");
  const type = site.projectTypes.includes(defaultType) ? defaultType : "";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get("phone")).replace(/\D/g, "").slice(-10);
    if (!/^[6-9]\d{9}$/.test(phone)) return setPhoneErr("Enter a 10-digit mobile number, like 98450 12345.");
    setPhoneErr("");
    const name = String(f.get("name")).trim();
    const msg = `Hi Invicto, I'm ${name}. I'd like a free home visit for ${f.get("type")} (budget ${f.get("budget")}) in ${f.get("area")}.`;
    setSent({ name, phone, msg });
  }

  if (sent)
    return (
      <div className="success" role="status">
        <h3>One last step, {sent.name}.</h3>
        <p style={{ margin: ".5rem 0 1.25rem" }}>Send your request on WhatsApp so it reaches the studio. We&apos;ll call you on {sent.phone} within one working day to book your home visit.</p>
        <a className="btn btn-primary" href={`https://wa.me/${site.phones[0].wa}?text=${encodeURIComponent(sent.msg)}`} target="_blank" rel="noopener">
          Send my request on WhatsApp
        </a>
      </div>
    );

  return (
    <form className="form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="phone">Mobile number</label>
        <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" aria-describedby={phoneErr ? "phone-err" : undefined} aria-invalid={!!phoneErr} />
        {phoneErr ? <span id="phone-err" className="err">{phoneErr}</span> : null}
      </div>
      <div className="field">
        <label htmlFor="type">What do you need?</label>
        <select id="type" name="type" required defaultValue={type}>
          <option value="" disabled>Choose one</option>
          {site.projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="budget">Budget</label>
        <select id="budget" name="budget" required defaultValue="">
          <option value="" disabled>Choose a range</option>
          {site.budgets.map((b) => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="area">Area</label>
        <select id="area" name="area" required defaultValue="">
          <option value="" disabled>Choose your area</option>
          {site.areas.map((a) => <option key={a}>{a}</option>)}
          <option>Other area in Bengaluru</option>
        </select>
      </div>
      <div className="full" style={{ display: "grid", gap: ".6rem" }}>
        <p className="privacy">We use your number only to arrange your visit. We never share it.</p>
        <button className="btn btn-primary" type="submit">Book my free home visit</button>
      </div>
    </form>
  );
}
