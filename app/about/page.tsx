import Link from "next/link";
import { site, toStyle, withStyle } from "@/lib/site";
import { TopBar, Header, Footer, WhatsAppFloat, StyleSwitcher } from "@/components/Chrome";
import LazyVideo from "@/components/LazyVideo";

export const metadata = {
  title: "About and studio | Invicto Design Studio",
  description: "Meet Dheeraj T and the Invicto team. Visit our design studio and workshop in Ullal, Bengaluru: address, map, hours and how we work.",
};

const values = [
  { t: "Designed before it's built", d: "You approve every room in 3D. Nothing goes into production until you have seen it and signed it off." },
  { t: "Made in our own unit", d: "Cutting, edge-banding and finishing happen in our Ullal workshop, so quality and dates stay in our hands." },
  { t: "One price, written down", d: "An itemised quote within 48 hours of the visit. What's on the quote is what you pay." },
  { t: "One person to call", d: "A single project manager tracks your home from the first visit to handover day." },
];

const hours = [
  ["Monday to Saturday", "10:00 am to 7:00 pm"],
  ["Sunday", "By appointment"],
];

export default async function About({ searchParams }: { searchParams: Promise<{ style?: string }> }) {
  const style = toStyle((await searchParams).style);
  const h = (p: string) => withStyle(p, style);
  const map = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;

  return (
    <div className="theme" data-style={style}>
      <TopBar />
      <Header style={style} />
      <main>
        <section className="about-hero">
          <img className="band-bg" src="/videos/visit.jpg" alt="" />
          <LazyVideo src="/videos/visit.mp4" className="band-bg" />
          <div className="wrap">
            <h1>A design studio with its own workshop</h1>
            <p>Invicto designs and builds home interiors across Bengaluru, from one modular kitchen to the whole apartment.</p>
          </div>
        </section>

        <section className="section wrap about-story" aria-labelledby="story-title">
          <div>
            <h2 id="story-title" className="eyebrow-title">Why Invicto exists</h2>
            <p className="lead">Most interior projects go wrong in the gap between the drawing and the build. Dheeraj T started Invicto to close that gap: the people who design your home are the people who make it.</p>
            <p>We sit with you at home, measure every wall, and show you the finished rooms in 3D before a single panel is cut. Then our own workshop in Ullal builds it, and our own team installs it in about 45 days.</p>
          </div>
          <ul className="facts">
            <li><b className="count" style={{ "--to": 250 } as React.CSSProperties}><span className="sr-only">250</span>+</b> homes designed</li>
            <li><b className="count" style={{ "--to": 45 } as React.CSSProperties}><span className="sr-only">45</span> days</b> sign-off to handover</li>
            <li><b className="count" style={{ "--to": 10 } as React.CSSProperties}><span className="sr-only">10</span>-year</b> replacement guarantee</li>
            <li><b className="count" style={{ "--to": 15 } as React.CSSProperties}><span className="sr-only">15</span>+</b> areas we visit</li>
          </ul>
        </section>

        <section className="section about-values" aria-labelledby="values-title">
          <div className="wrap">
            <h2 id="values-title" className="eyebrow-title">How we work</h2>
            <ol className="values">
              {values.map((v, i) => (
                <li key={v.t} style={{ "--i": i } as React.CSSProperties}><h3>{v.t}</h3><p>{v.d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section wrap founder-block" aria-labelledby="founder-title">
          <div className="founder-photo" aria-hidden="true"><span>{site.founder.initials}</span></div>
          <div>
            <h2 id="founder-title" className="eyebrow-title">{site.founder.name}</h2>
            <p className="founder-role">{site.founder.role}</p>
            <p className="lead">&ldquo;I meet every client at the first visit and sign off every design before it goes to the workshop. If something isn&apos;t right, it&apos;s on me.&rdquo;</p>
            <div className="hero2-ctas">
              <Link className="btn btn-primary" href={h("/#visit")}>Book a free home visit</Link>
              <a className="btn btn-ghost" href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].display}</a>
            </div>
          </div>
        </section>

        <section id="find-us" className="section find-us" aria-labelledby="find-title">
          <div className="wrap find-grid">
            <div className="find-card">
              <h2 id="find-title">Visit the studio</h2>
              <p>See and touch finishes, hardware and sample shutters, and watch your design come together in 3D.</p>
              <dl>
                <div><dt>Address</dt><dd>{site.address}</dd></div>
                <div><dt>Hours</dt><dd>{hours.map(([d, t]) => <span key={d}>{d}: {t}<br /></span>)}</dd></div>
                <div><dt>Phone</dt><dd>{site.phones.map((p) => <span key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a><br /></span>)}</dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              </dl>
              <div className="hero2-ctas">
                <a className="btn btn-primary" href={site.mapUrl} target="_blank" rel="noopener">Get directions</a>
                <a className="btn btn-ghost" href={`https://wa.me/${site.phones[0].wa}?text=${encodeURIComponent("Hi Invicto, I'd like to visit the studio.")}`} target="_blank" rel="noopener">WhatsApp us first</a>
              </div>
            </div>
            <iframe className="find-map" title={`Map: ${site.address}`} src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          </div>
          <div className="wrap">
            <h3 className="areas-title">We visit homes in</h3>
            <ul className="areas">{site.areas.map((a) => <li key={a}>{a}</li>)}<li>and across Bengaluru</li></ul>
          </div>
        </section>
      </main>
      <Footer style={style} />
      <WhatsAppFloat />
      <StyleSwitcher style={style} path="/about" />
    </div>
  );
}
