"use client";
import LazyVideo from "./LazyVideo";
import { useState } from "react";
import { rooms, styles, moods, questions, defaultAnswers, buildPrompt, type Answers } from "@/lib/presets";
import BeforeAfter from "./BeforeAfter";
import { uploadPhoto, redesign } from "@/lib/kontext";
import CameraButton from "./CameraButton";

const MAX_SIDE = 768; // smaller input = much faster designs and a quick upload; still sharp on screen

type Design = { style: string; label: string; status: "queued" | "processing" | "succeeded" | "failed"; output?: string; error?: string; fallback?: boolean };

// When the free AI engine is busy or out of time, show our own photo of that style instead of an error.
const fallbackFor = (style: string) => `/videos/style-${style}.jpg`;

// Downscale on the device so phones don't upload 8 MB camera photos.
async function toSmallJpeg(file: File) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.88);
}


// Demo photos so a visitor can try the studio without their own picture
const SAMPLES = [
  { src: "/samples/bare-living.jpg", label: "Bare living room" },
  { src: "/samples/empty-window.jpg", label: "Empty room, big window" },
];

export default function RoomStudio({ quoteHref }: { quoteHref: string; initialStyle?: string }) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [sample, setSample] = useState("");
  const [room, setRoom] = useState<string>("living");
  const [answers, setAnswers] = useState<Answers>(() => defaultAnswers("living"));
  const [mood, setMood] = useState<string>("cozy");
  const [notes, setNotes] = useState("");
  const [designs, setDesigns] = useState<Design[]>([]);
  const [picked, setPicked] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [uploadPct, setUploadPct] = useState<number | null>(null); // null = not uploading
  const [dock, setDock] = useState(false); // floating status panel

  async function trySample(src: string) {
    const blob = await (await fetch(src)).blob();
    await pick(new File([blob], src.split("/").pop()!, { type: "image/jpeg" }));
    setSample(src);
  }

  async function pick(file?: File) {
    setSample("");
    setError("");
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return setError("Use a JPG, PNG or WebP photo. iPhone HEIC photos: share as JPG first.");
    if (file.size > 15 * 1024 * 1024) return setError("That photo is over 15 MB. Pick a smaller one.");
    try {
      setPhoto(await toSmallJpeg(file));
      setDesigns([]);
    } catch {
      setError("Couldn't open that photo. Try another one.");
    }
  }

  function chooseRoom(id: string) {
    setRoom(id);
    setAnswers(defaultAnswers(id)); // each room has its own questions
  }
  function toggle(qid: string, oid: string, multi?: boolean) {
    setAnswers((a) => {
      const cur = a[qid] ?? [];
      return { ...a, [qid]: multi ? (cur.includes(oid) ? cur.filter((x) => x !== oid) : [...cur, oid]) : [oid] };
    });
  }

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!photo) return setError("Add a photo of your room first.");
    setError(""); setBusy(true); setPicked(0); setDock(true); setUploadPct(0);
    // On phones the results sit below the long form: take the visitor there so they see progress.
    if (matchMedia("(max-width: 860px)").matches) document.querySelector(".stage")?.scrollIntoView({ behavior: "smooth", block: "start" });
    const m = moods.find((x) => x.id === mood)!;
    const list: Design[] = m.styles.map((s) => ({ style: s, label: styles.find((x) => x.id === s)!.label, status: "queued" }));
    setDesigns(list);
    const set = (i: number, d: Partial<Design>) => setDesigns((all) => all.map((x, k) => (k === i ? { ...x, ...d } : x)));
    const seed = Math.floor(Math.random() * 1e9);
    let ok = -1;
    try {
      const path = await uploadPhoto(photo, setUploadPct);
      setUploadPct(null);
      // One at a time: the free engine runs one job per visitor. Each card fills in as it finishes.
      for (let i = 0; i < list.length; i++) {
        const prompt = buildPrompt(room, list[i].style, notes, answers, mood)!;
        set(i, { status: "processing" });
        try {
          set(i, { status: "succeeded", output: await redesign(path, prompt, seed) });
          if (ok < 0) { ok = i; setPicked(i); }
        } catch {
          // Engine busy, slow or or out of free time: fill this and every remaining card with style photos at once.
          for (let k = i; k < list.length; k++) set(k, { status: "succeeded", output: fallbackFor(list[k].style), fallback: true });
          if (ok < 0) { ok = i; setPicked(i); }
          break;
        }
      }
    } catch {
      setDesigns((all) => all.map((d) => ({ ...d, status: "succeeded", output: fallbackFor(d.style), fallback: true })));
      ok = 0; setPicked(0);
    } finally {
      setBusy(false);
      setUploadPct(null);
      if (ok >= 0) setTimeout(() => setDock(false), 7000); // errors stay until closed
    }
  }

  const roomLabel = rooms.find((r) => r.id === room)!.label;
  const current = designs[picked];
  const moodObj = moods.find((m) => m.id === mood)!;
  const styleNames = moodObj.styles.map((s) => styles.find((x) => x.id === s)!.label);
  const ready = designs.filter((d) => d.status === "succeeded").length;
  const running = designs.find((d) => d.status === "processing");
  const finished = designs.filter((d) => d.status === "succeeded" || d.status === "failed").length;
  const status =
    uploadPct !== null ? { title: "Uploading your photo", sub: `${Math.round(uploadPct * 100)}%`, p: uploadPct * 0.1 }
    : running ? { title: `Designing ${running.label}`, sub: `${ready} of ${designs.length} ready · under a minute each`, p: 0.1 + (finished + 0.5) / designs.length * 0.9 }
    : busy ? { title: "Getting ready", sub: "Waking up the design engine", p: 0.05 }
    : ready && designs.every((d) => d.fallback) ? { title: "4 style ideas for your room", sub: "From our studio. Tap one to see it bigger", p: 1 }
    : ready ? { title: ready === designs.length ? "Your 4 designs are ready" : `${ready} of ${designs.length} designs ready`, sub: designs.some((d) => d.fallback) ? "Tap a design to see it bigger" : "Tap a design to compare it with your photo", p: 1 }
    : { title: "No designs this time", sub: error || "Try again in a minute.", p: 1 };

  return (
    <div className="studio">
      <form className="panel" onSubmit={generate}>
        <div>
          <h1>AI room studio</h1>
          <p className="studio-intro">Upload a photo of a room, a bare wall or your garage. Answer a few questions and see it redesigned four ways. Free, no sign-up.</p>
        </div>

        <fieldset>
          <legend>1. Your photo</legend>
          <label
            className={`drop${over ? " over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); pick(e.dataTransfer.files[0]); }}
          >
            <input className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pick(e.target.files?.[0])} />
            <b>{photo ? "Change photo" : "Choose a photo"}</b>
            <span><i className="drag-hint">or drag it here. </i>Shoot from a corner, in daylight, with the whole wall in frame.</span>
          </label>
          <CameraButton onPhoto={pick} />
          <div className="samples">
            <span>No photo handy? Try one of ours:</span>
            {SAMPLES.map((s) => (
              <button key={s.src} type="button" className={photo && sample === s.src ? "on" : ""} onClick={() => trySample(s.src)} aria-label={`Use sample photo: ${s.label}`}>
                <img src={s.src} alt="" width={120} height={68} />
                <small>{s.label}</small>
              </button>
            ))}
          </div>
        </fieldset>

        {photo ? (
          <>
            <fieldset>
              <legend>2. What is in the photo?</legend>
              <div className="options">
                {rooms.map((r) => (
                  <label key={r.id} className="opt">
                    <input type="radio" name="room" value={r.id} checked={room === r.id} onChange={() => chooseRoom(r.id)} />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="quiz" key={room}>
              <legend>3. Your {roomLabel.toLowerCase()}</legend>
              {questions[room].map((q) => (
                <div key={q.id} className="quiz-q" role={q.multi ? "group" : "radiogroup"} aria-label={q.label}>
                  <span className="quiz-label">{q.label}{q.multi ? <small> (pick any)</small> : null}</span>
                  <div className="options">
                    {q.options.map((op) => (
                      <label key={op.id} className="opt">
                        <input
                          type={q.multi ? "checkbox" : "radio"}
                          name={`${room}-${q.id}`}
                          checked={(answers[q.id] ?? []).includes(op.id)}
                          onChange={() => toggle(q.id, op.id, q.multi)}
                        />
                        <span>{op.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>

            <fieldset>
              <legend>4. How should it feel?</legend>
              <div className="moods">
                {moods.map((m) => (
                  <label key={m.id} className="mood">
                    <input type="radio" name="mood" value={m.id} checked={mood === m.id} onChange={() => setMood(m.id)} />
                    <span><b>{m.label}</b><small>{m.hint}</small></span>
                  </label>
                ))}
              </div>
              <p className="hint">You'll see it as {styleNames.slice(0, -1).join(", ")} and {styleNames.at(-1)}.</p>
            </fieldset>

            <div>
              <label htmlFor="notes" style={{ fontWeight: 700, display: "block", marginBottom: ".5rem" }}>5. Anything else? (optional)</label>
              <textarea id="notes" maxLength={160} value={notes} onChange={(e) => setNotes(e.target.value.replace(/[^\p{L}\p{N} ,.'-]/gu, " "))} placeholder="e.g. sage green walls, more storage, keep the window" />
              <p className="hint">{160 - notes.length} characters left</p>
            </div>
          </>
        ) : (
          <p className="hint">Once your photo is in, we'll ask a few quick questions about that space: beds and wardrobes for a bedroom, layout and finishes for a kitchen.</p>
        )}

        {error ? <p className="error" role="alert">{error}</p> : null}
        <button className="btn btn-primary" type="submit" disabled={busy || !photo}>
          {busy ? "Designing your room…" : designs.length ? "Make 4 new designs" : "Show me 4 designs"}
        </button>
      </form>

      <div className="stage" aria-live="polite">
        {photo && current?.fallback && current.output ? (
          <figure className="fallback-look" key={current.output}>
            <img src={current.output} alt={`${current.label} interior by Invicto`} />
            <figcaption>{current.label} style, from our studio. Tap the design button again to redesign your own photo.</figcaption>
          </figure>
        ) : photo && current?.status === "succeeded" && current.output ? (
          <BeforeAfter key={current.output} before={photo} after={current.output} beforeLabel="Your photo" afterLabel={current.label} alt="Your room" hint />
        ) : photo ? (
          <div className={`stage-photo${busy ? " scanning" : ""}`} key={photo}>
            <img src={photo} alt="Your uploaded room" />
            {busy ? <div className="working"><span className="spinner" aria-hidden="true" />Designing your {roomLabel.toLowerCase()} four ways…</div> : null}
          </div>
        ) : (
          <div className="empty">
            <img className="band-bg" src="/videos/studio.jpg" alt="" />
            <LazyVideo src="/videos/studio.mp4" className="band-bg" />
            <p>Your photo and four redesigns will appear here.</p>
          </div>
        )}

        {designs.length ? (
          <ul className="looks" aria-label="Your four designs">
            {designs.map((d, i) => (
              <li key={d.style} style={{ "--i": i } as React.CSSProperties}>
                <button type="button" className="look" aria-pressed={i === picked} disabled={d.status !== "succeeded"} onClick={() => setPicked(i)}>
                  {d.status === "succeeded" && d.output ? <img src={d.output} alt="" /> : <span className={`look-ph ${d.status}`}>{d.status === "failed" ? "Didn't work" : d.status === "queued" ? "Up next" : <i className="look-bar" aria-hidden="true" />}</span>}
                  <span className="look-name">{d.label}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {current?.status === "succeeded" && current.output ? (
          <div className="stage-actions">
            <a className="btn btn-primary" href={quoteHref}>Get a quote for this design</a>
            <a className="btn btn-ghost" href={current.output} target="_blank" rel="noopener" download>Save image</a>
          </div>
        ) : null}
      </div>

      {dock && designs.length ? (
        <div className={`dock${busy ? " live" : ""}`} role="status" aria-live="polite">
          <span className="dock-orb" aria-hidden="true" />
          <button type="button" className="dock-text" onClick={() => document.querySelector(".stage")?.scrollIntoView({ behavior: "smooth", block: "start" })}>
            <b key={status.title}>{status.title}</b><small>{status.sub}</small>
          </button>
          <ul className="dock-dots" aria-hidden="true">
            {designs.map((d) => <li key={d.style} data-s={d.status} />)}
          </ul>
          <button type="button" className="dock-x" aria-label="Hide status" onClick={() => setDock(false)}>×</button>
          <span className="dock-bar" style={{ "--p": status.p } as React.CSSProperties} aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
}
