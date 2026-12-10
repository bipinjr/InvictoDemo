import Link from "next/link";
import ModeToggle from "./ModeToggle";
import MobileMenu from "./MobileMenu";
import { site, withStyle, type StyleId } from "@/lib/site";

const [main, second] = site.phones;
const wa = (n: string, text?: string) => `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

const WaIcon = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
  </svg>
);

export function TopBar() {
  return (
    <div className="topbar">
      <div className="wrap">
        <span>Free home visits across Bengaluru</span>
        <span className="topbar-links">
          <a href={`tel:${main.tel}`}>Call {main.display}</a>
          <a href={wa(main.wa)}>WhatsApp us</a>
          <Link href="/about#find-us">Visit our studio</Link>
        </span>
      </div>
    </div>
  );
}

export function Header({ style }: { style: StyleId }) {
  const h = (p: string) => withStyle(p, style);
  return (
    <header className="header">
      <div className="wrap">
        <Link className="logo" href={h("/")}>
          <img className="logo-mark" src="/logo.png" alt="" width="44" height="44" />
          <span>Invicto<small>Design Studio</small></span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href={h("/#range")}>Rooms</Link>
          <Link href={h("/#projects")}>Projects</Link>
          <Link href={h("/#pricing")}>Pricing</Link>
          <Link href={h("/studio")}>AI room studio</Link>
          <Link href={h("/about")}>About</Link>
        </nav>
        <div className="header-actions">
          <a className="btn btn-ghost btn-sm" href={wa(main.wa)}><WaIcon /> WhatsApp</a>
          <Link className="btn btn-primary btn-sm" href={h("/#visit")}>Book a free visit</Link>
          <MobileMenu
            items={[
              { href: h("/"), label: "Home" },
              { href: h("/#range"), label: "Rooms we design" },
              { href: h("/#projects"), label: "Projects" },
              { href: h("/#pricing"), label: "Packages and prices" },
              { href: h("/studio"), label: "AI room studio" },
              { href: h("/about"), label: "About and studio" },
              { href: h("/#faq"), label: "FAQ" },
            ]}
            call={{ href: main.tel, label: main.display }}
            whatsapp={wa(main.wa)}
            book={h("/#visit")}
          />
        </div>
      </div>
    </header>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={wa(main.wa, "Hi Invicto, I'd like to know more about home interiors.")} aria-label="Chat with Invicto on WhatsApp">
      <WaIcon /> Chat
    </a>
  );
}

export function Footer({ style }: { style: StyleId }) {
  const h = (p: string) => withStyle(p, style);
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo"><img className="logo-mark" src="/logo.png" alt="" width="44" height="44" /><span>Invicto<small>Design Studio</small></span></p>
          <p className="footer-note">Home interiors designed in 3D and installed in 45 days. Designed and built in Ullal, Bengaluru.</p>
          <p className="socials">
            <a href={site.social.instagram} rel="noopener">Instagram</a>
            <a href={site.social.facebook} rel="noopener">Facebook</a>
          </p>
        </div>
        <nav aria-label="Rooms">
          <h3>Rooms</h3>
          {site.projectTypes.map((t) => <Link key={t} href={h(`/?type=${encodeURIComponent(t)}#visit`)}>{t}</Link>)}
        </nav>
        <nav aria-label="Company">
          <h3>Company</h3>
          <Link href={h("/#projects")}>Projects</Link>
          <Link href={h("/about")}>About and studio</Link>
          <Link href={h("/#warranty")}>Warranty</Link>
          <Link href={h("/studio")}>AI room studio</Link>
          <Link href={h("/#faq")}>FAQ</Link>
        </nav>
        <div>
          <h3>Contact</h3>
          {[main, second].map((p) => (
            <p key={p.tel}>
              <a href={`tel:${p.tel}`}>Call {p.display}</a><br />
              <a href={wa(p.wa)}>WhatsApp {p.display}</a>
            </p>
          ))}
          <p><a href={`mailto:${site.email}`}>{site.email}</a><br /><span className="footer-note">{site.replyPromise}</span></p>
          <p>{site.address}<br /><a href={site.mapUrl} rel="noopener">Get directions</a></p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Privacy and terms pages to follow</span>
      </div>
    </footer>
  );
}

// Demo-only: lets the client flip between the three directions on any page.
export function StyleSwitcher({ style, path }: { style: StyleId; path: string }) {
  return (
    // A, B and C stay reachable at ?style=b / ?style=c and /styles; visitors get the light and dark switch
    style && path ? <ModeToggle /> : null
  );
}
