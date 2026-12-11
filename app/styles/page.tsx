import Link from "next/link";
import { styleDirections } from "@/lib/site";
import ScaledFrame from "@/components/ScaledFrame";

export const metadata = { title: "Style directions | Invicto redesign", robots: { index: false } };

export default function Styles() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", background: "#f5f5f4", color: "#1a1a1a", minHeight: "100dvh", padding: "3rem 0" }}>
      <div className="wrap">
        <h1 style={{ fontFamily: "inherit", fontSize: "clamp(1.8rem,3vw,2.4rem)" }}>Invicto redesign: three style directions</h1>
        <p style={{ color: "#555", margin: ".75rem 0 2rem", maxWidth: "62ch" }}>
          Same pages and content, three visual treatments. Open any one to scroll the full homepage, then pick a
          direction. Colours and fonts can be mixed afterwards.
        </p>
        <div className="dirs">
          {(Object.keys(styleDirections) as Array<keyof typeof styleDirections>).map((id) => {
            const d = styleDirections[id];
            return (
              <article key={id} className="dir">
                <ScaledFrame src={`/?style=${id}`} title={`${d.name} preview`} />
                <div className="dir-body">
                  <h2 style={{ fontFamily: "inherit", fontSize: "1.35rem" }}>{id.toUpperCase()}. {d.name}</h2>
                  <p>{d.mood}</p>
                  <div className="swatches" aria-label="Colour palette">
                    {d.swatches.map((c) => <i key={c} style={{ background: c }} title={c} />)}
                  </div>
                  <p style={{ fontSize: ".9rem" }}>Type: {d.font}</p>
                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                    <Link className="btn btn-primary" style={{ "--accent": "#1a1a1a", "--accent-ink": "#fff", "--r-btn": "999px" } as React.CSSProperties} href={`/?style=${id}`}>Open homepage</Link>
                    <Link className="btn btn-ghost" style={{ "--r-btn": "999px" } as React.CSSProperties} href={`/studio?style=${id}`}>Open AI studio</Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
