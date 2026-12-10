import Link from "next/link";
import { chapters as C, img, poster, withStyle, type StyleId } from "@/lib/site";
import LazyVideo from "./LazyVideo";

// Six room chapters, each revealed a different way as you scroll (CSS scroll-driven animations,
// see .ch-* in globals.css). Without support or with reduced motion, everything shows in its final state.
export default function Chapters({ style }: { style: StyleId }) {
  const quote = (t: string) => withStyle(`/?type=${encodeURIComponent(t)}#visit`, style);

  const Copy = ({ c, n }: { c: { title: string; text: string; points?: string[]; type: string }; n: number }) => (
    <div className="ch-copy">
      <span className="ch-num">{String(n).padStart(2, "0")} / 06</span>
      <h2 id={`ch${n}`}>{c.title}</h2>
      <p>{c.text}</p>
      {c.points ? <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
      <Link className="btn btn-primary btn-sm" href={quote(c.type)}>Get a {c.type.toLowerCase()} quote</Link>
    </div>
  );

  return (
    <div className="chapters">
      {/* 01 Kitchen: frame opens from a thin slit, like a drawer sliding out */}
      <section id={C.kitchen.id} className="ch wrap" aria-labelledby="ch1">
        <Copy c={C.kitchen} n={1} />
        <div className="ch-media ch-drawer">
          <img src={poster(C.kitchen.video)} alt="Modular kitchen with walnut cabinets and a quartz countertop" loading="lazy" />
          <LazyVideo src={C.kitchen.video} />
        </div>
      </section>

      {/* 02 Living: scrolling wipes the empty room into the furnished one */}
      <section id={C.living.id} className="ch ch-flip wrap" aria-labelledby="ch2">
        <Copy c={C.living} n={2} />
        <div className="ch-media ch-wipe">
          <img src={img(C.living.before, 1600)} alt="Empty room before design" loading="lazy" />
          <div className="ch-wipe-after">
            <img src={img(C.living.img, 1600)} alt="The same room furnished" loading="lazy" />
          </div>
          <span className="ba-tag l" aria-hidden="true">Before</span>
          <span className="ba-tag r" aria-hidden="true">After</span>
        </div>
      </section>

      {/* 03 Bedroom: two wardrobe doors slide apart */}
      <section id={C.bedroom.id} className="ch wrap" aria-labelledby="ch3">
        <Copy c={C.bedroom} n={3} />
        <div className="ch-media ch-doors">
          <img src={poster(C.bedroom.video)} alt="Bedroom with full-height wardrobe and wooden headboard" loading="lazy" />
          <LazyVideo src={C.bedroom.video} />
          <span className="door l" style={{ backgroundImage: `url(${img(C.bedroom.door, 900)})` }} aria-hidden="true" />
          <span className="door r" style={{ backgroundImage: `url(${img(C.bedroom.door, 900)})` }} aria-hidden="true" />
        </div>
      </section>

      {/* 04 Full home: page scrolls down, rooms travel sideways */}
      <section id={C.tour.id} className="ch-tour" aria-labelledby="ch4">
        <div className="ch-tour-sticky">
          <div className="wrap ch-tour-head">
            <div>
              <span className="ch-num">04 / 06</span>
              <h2 id="ch4">{C.tour.title}</h2>
              <p>{C.tour.text}</p>
            </div>
            <Link className="btn btn-primary btn-sm" href={quote(C.tour.type)}>Get a full home quote</Link>
          </div>
          <ul className="ch-tour-track">
            {C.tour.rooms.map((r, k) => (
              <li key={r.name}>
                <img src={"video" in r && r.video ? poster(r.video) : img(r.img, 1200)} alt={`${r.name} in a full home interior`} loading="lazy" />
                {"video" in r && r.video ? <LazyVideo src={r.video} /> : null}
                <span><b>{String(k + 1).padStart(2, "0")}</b> {r.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 05 Office: a small window zooms out to the full floor */}
      <section id={C.office.id} className="ch ch-stack wrap" aria-labelledby="ch5">
        <Copy c={C.office} n={5} />
        <div className="ch-media ch-zoom">
          <img src={poster(C.office.video)} alt="Open-plan office with workstations and meeting areas" loading="lazy" />
          <LazyVideo src={C.office.video} />
        </div>
      </section>

      {/* 06 Custom furniture: a stack of wood swatches fans out */}
      <section id={C.furniture.id} className="ch ch-flip wrap" aria-labelledby="ch6">
        <Copy c={C.furniture} n={6} />
        <div className="ch-fan" aria-label="Wood finishes">
          {C.furniture.swatches.map((s, k) => (
            <figure key={s.name} className="swatch" style={{ "--i": k } as React.CSSProperties}>
              <img src={img(s.img, 500)} alt="" loading="lazy" />
              <figcaption>{s.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
