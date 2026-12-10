import Link from "next/link";
import { site, img, poster, P, toStyle, withStyle } from "@/lib/site";
import LazyVideo from "@/components/LazyVideo";
import Intro from "@/components/Intro";
import { styles as aiStyles } from "@/lib/presets";
import { TopBar, Header, Footer, WhatsAppFloat, StyleSwitcher } from "@/components/Chrome";
import HeroCarousel from "@/components/HeroCarousel";
import BeforeAfter from "@/components/BeforeAfter";
import Testimonials from "@/components/Testimonials";
import Chapters from "@/components/Chapters";
import LeadForm from "@/components/LeadForm";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      name: site.name,
      telephone: site.phones[0].tel,
      email: site.email,
      address: { "@type": "PostalAddress", addressLocality: "Ullal, Bengaluru", postalCode: "560110", addressCountry: "IN" },
      areaServed: "Bengaluru",
    },
    {
      "@type": "FAQPage",
      mainEntity: site.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default async function Home({ searchParams }: { searchParams: Promise<{ style?: string; type?: string }> }) {
  const sp = await searchParams;
  const style = toStyle(sp.style);
  const h = (p: string) => withStyle(p, style);
  const typeHref = (t: string) => h(`/?type=${encodeURIComponent(t)}#visit`);

  return (
    <div className="theme" data-style={style}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TopBar />
      <Header style={style} />

      <main>
        <Intro />
        <HeroCarousel style={style} />

        <div className="ticker" aria-hidden="true">
          <div>{[0, 1].map((r) => <span key={r}>{site.areas.map((a) => <b key={a}>{a}</b>)}</span>)}</div>
        </div>

        <section className="statement wrap" aria-label="Our promise">
          <p className="statement-line">
            Where design meets{" "}
            <span className="rotator" aria-hidden="true">
              <span>{site.rotating.map((w) => <span key={w}>{w}</span>)}</span>
            </span>
            <span className="sr-only">{site.rotating.join(", ")}</span>
          </p>
          <ul className="facts">
            <li><b className="count" style={{ "--to": 250 } as React.CSSProperties}><span className="sr-only">250</span>+</b> homes designed</li>
            <li><b className="count" style={{ "--to": 45 } as React.CSSProperties}><span className="sr-only">45</span> days</b> design sign-off to handover</li>
            <li><b className="count" style={{ "--to": 10 } as React.CSSProperties}><span className="sr-only">10</span>-year</b> replacement guarantee</li>
            <li><b>Free</b> home visit and 3D plan</li>
          </ul>
        </section>

        <section id="range" className="section wrap" aria-labelledby="range-title">
          <h2 id="range-title" className="eyebrow-title">Explore our range</h2>
          <div className="range">
            {site.range.map((r) => (
              <article key={r.title} className="range-card">
                <img src={"video" in r && r.video ? poster(r.video) : img(r.img, 1000)} alt={`${r.title} by Invicto`} loading="lazy" width={1000} height={1250} />
                {"video" in r && r.video ? <LazyVideo src={r.video} /> : null}
                <div className="range-copy">
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <Link className="btn btn-light btn-sm" href={typeHref(r.type)}>Get a quote</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="made" aria-labelledby="made-title">
          <div className="made-media">
            <img src="/videos/materials.jpg" alt="" loading="lazy" />
            <LazyVideo src="/videos/materials.mp4" />
          </div>
          <div className="made-copy">
            <h2 id="made-title">Made in our own unit in Ullal</h2>
            <p>Every shutter is cut, edge-banded and finished on our own machines, so the finish you pick in the studio is the finish that reaches your home.</p>
            <ul>
              <li><b>BWP plywood</b> for kitchens and bathrooms</li>
              <li><b>CNC-cut</b> panels, accurate to the millimetre</li>
              <li><b>80+ finishes</b> to see and touch before you sign</li>
            </ul>
          </div>
          <div className="made-media">
            <img src="/videos/factory.jpg" alt="" loading="lazy" />
            <LazyVideo src="/videos/factory.mp4" />
          </div>
        </section>

        <Chapters style={style} />

        <section className="section discover" aria-labelledby="discover-title">
          <div className="wrap">
            <h2 id="discover-title" className="eyebrow-title">Discover new: AI room studio</h2>
            <div className="discover-grid">
              <BeforeAfter before="/pairs/living-before.jpg" after="/pairs/living-after.webp" beforeLabel="Your photo" afterLabel="AI design" alt="Example room" hint />
              <div>
                <h3 className="discover-head">Upload a photo of any room, wall or garage. See it redesigned four ways in about a minute.</h3>
                <ol className="discover-steps">
                  <li>Take a photo from a corner, in daylight</li>
                  <li>Tell us the room, what you need and how it should feel</li>
                  <li>Compare before and after, then get a quote</li>
                </ol>
                <Link className="btn btn-primary" href={h("/studio")}>Try it free, no sign-up</Link>
                <p className="hint" style={{ marginTop: ".75rem" }}>A real result from our AI studio: the empty room on the left, redesigned on the right.</p>
              </div>
            </div>
            <ul className="rail" aria-label="Styles you can try">
              {aiStyles.map((s) => (
                <li key={s.id}>
                  <Link className="rail-card" href={h(`/studio?preset=${s.id}`)}>
                    <span className="rail-media">
                      <img src={`/videos/style-${s.id}.jpg`} alt="" loading="lazy" width={600} height={450} />
                      <LazyVideo src={`/videos/style-${s.id}.mp4`} />
                    </span>
                    <span className="rail-name">{s.label}</span>
                    <span className="rail-dots" aria-hidden="true">{s.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
                    <span className="rail-cta">Try on my room</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="pricing" className="section wrap" aria-labelledby="pricing-title">
          <h2 id="pricing-title" className="eyebrow-title">Packages and prices</h2>
          <ul className="packages">
            {site.packages.map((p) => (
              <li key={p.name} className="package">
                <h3>{p.name}</h3>
                <p className="price"><small>From</small> {p.from}</p>
                <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <Link className="btn btn-ghost btn-sm" href={typeHref("Full home")}>Get my exact quote</Link>
              </li>
            ))}
          </ul>
          <p className="hint">Starting prices. Your exact, itemised quote comes within 48 hours of the free home visit.</p>

          <div id="warranty" className="warranty">
            <h3>What&apos;s covered</h3>
            <table>
              <thead><tr><th scope="col">Item</th><th scope="col">Cover</th><th scope="col">Details</th></tr></thead>
              <tbody>
                {site.warranty.map((w) => (
                  <tr key={w.item}><th scope="row">{w.item}</th><td>{w.cover}</td><td>{w.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section timeline-band" aria-labelledby="time-title">
          <img className="band-bg" src="/videos/pricing.jpg" alt="" loading="lazy" />
          <LazyVideo src="/videos/pricing.mp4" className="band-bg" />
          <div className="wrap">
            <h2 id="time-title" className="eyebrow-title">45 days, start to finish</h2>
            <ol className="timeline">
              {site.timeline.map((t) => (
                <li key={t.title}><span className="days">{t.days}</span><h3>{t.title}</h3><p>{t.text}</p></li>
              ))}
            </ol>
            <p className="timeline-note">Your handover date is written into your quote, and one project manager tracks it from day one.</p>
          </div>
        </section>

        <section id="projects" className="section wrap" aria-labelledby="projects-title">
          <h2 id="projects-title" className="eyebrow-title">Featured projects across Bangalore</h2>
          <div className="featured">
            {site.projects.map((p) => (
              <article key={p.title + p.area} className="feat">
                <div className="feat-media">
                  <img src={"video" in p && p.video ? poster(p.video) : img(p.img, 1200)} alt={`${p.title} in ${p.area}, Bangalore`} loading="lazy" width={1200} height={900} />
                  {"video" in p && p.video ? <LazyVideo src={p.video} /> : null}
                </div>
                <h3>{p.title}, {p.area}</h3>
                <dl>
                  <div><dt>Size</dt><dd>{p.size}</dd></div>
                  <div><dt>Scope</dt><dd>{p.scope}</dd></div>
                  <div><dt>Built in</dt><dd>{p.days}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section id="studio-visit" className="section visit-band" aria-labelledby="studio-title">
          <div className="wrap visit-grid">
            <div>
              <h2 id="studio-title" className="eyebrow-title left">Visit our studio</h2>
              <div className="visit-media">
                <img src="/videos/visit.jpg" alt="Material samples and drawings at the Invicto studio" loading="lazy" />
                <LazyVideo src="/videos/visit.mp4" />
              </div>
              <div className="studio-card">
                <h3>Invicto Design Studio and workshop</h3>
                <p>{site.address}</p>
                <p><a href={`tel:${site.phones[0].tel}`}>Call {site.phones[0].display}</a></p>
                <a className="btn btn-ghost btn-sm" href="https://www.google.com/maps/search/?api=1&query=Invicto+Design+Studio+Ullal+Bengaluru" target="_blank" rel="noopener">Get directions</a>
              </div>
              <h3 className="areas-title">We visit homes in</h3>
              <ul className="areas">{site.areas.map((a) => <li key={a}>{a}</li>)}<li>and across Bengaluru</li></ul>
              <div id="about" className="founder">
                <span className="avatar" aria-hidden="true">{site.founder.initials}</span>
                <div>
                  <h3>{site.founder.name}</h3>
                  <p>{site.founder.role}. Dheeraj meets every client at the first visit and signs off every design before it goes into production.</p>
                </div>
              </div>
            </div>
            <iframe
              className="map"
              title="Map showing Invicto Design Studio in Ullal, Bengaluru"
              src="https://www.google.com/maps?q=Ullal,+Bengaluru+560110&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="section wrap" aria-labelledby="reviews-title">
          <h2 id="reviews-title" className="eyebrow-title">Testimonials</h2>
          <Testimonials />
          <p className="center">
            <a className="btn btn-ghost btn-sm" href="https://www.google.com/maps/search/?api=1&query=Invicto+Design+Studio+Bengaluru" target="_blank" rel="noopener">Read our reviews on Google</a>
          </p>
        </section>

        <section id="faq" className="section wrap narrow" aria-labelledby="faq-title">
          <h2 id="faq-title" className="eyebrow-title">Questions people ask</h2>
          <div className="faq">
            {site.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="visit" className="section visit-form-band" aria-labelledby="visit-title">
          <img className="band-bg" src="/videos/booking.jpg" alt="" loading="lazy" />
          <LazyVideo src="/videos/booking.mp4" className="band-bg" />
          <div className="wrap contact">
            <div>
              <h2 id="visit-title">Book a free home visit</h2>
              <ul className="ticks">
                <li>A designer measures your home and listens to what you need</li>
                <li>A 3D design of your space</li>
                <li>An itemised quote within 48 hours</li>
                <li>No obligation to go ahead</li>
              </ul>
              <p>Prefer to talk now? Call or WhatsApp <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>.</p>
            </div>
            <LeadForm key={sp.type ?? ""} defaultType={sp.type} />
          </div>
        </section>
      </main>

      <Footer style={style} />
      <WhatsAppFloat />
      <StyleSwitcher style={style} path="/" />
    </div>
  );
}
