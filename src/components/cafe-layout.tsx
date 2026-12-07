import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
  Instagram,
  MessageCircle,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { address, phone, whatsapp, instagram } from "@/lib/cafe";
const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Our Menu" },
  { to: "/about", label: "About Us" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Visit Us" },
] as const;
export function CafeLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 15);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Chai and Co. home">
            Chai <span>&</span> Co.
            <small className="brand-caption">Chai. Conversations. Connections.</small>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((l) => (
              <Link key={l.to} to={l.to} activeOptions={{ exact: true }} className="nav-link">
                {l.label}
              </Link>
            ))}
            <Button asChild variant="cafe">
              <Link to="/reservations">
                Reserve a Table <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            className="mobile-toggle"
            variant="ghost"
            size="icon"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link to="/reservations" onClick={() => setOpen(false)}>
              Reserve a Table ↗
            </Link>
          </nav>
        )}
      </header>
      <main className="fade-in">{children}</main>
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand">
              Chai & Co.
            </Link>
            <p className="mt-4">
              Good chai. Great conversations.
              <br />A little pause in the heart of Durg.
            </p>
          </div>
          <div>
            <h3>Come on over</h3>
            <p>{address}, India.</p>
            <p className="mt-3">
              <a href={`tel:${phone}`}>+91 79744 17500</a>
            </p>
          </div>
          <div>
            <h3>Stay a little longer</h3>
            <div className="footer-links">
              <Link to="/menu">Our Menu</Link>
              <Link to="/reservations">Reserve a Table</Link>
              <a href={instagram} target="_blank" rel="noreferrer">
                Instagram ↗
              </a>
              <Link to="/admin">Café Administrator</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Chai & Co. All rights reserved.</span>
          <span>Made for moments worth sharing.</span>
        </div>
      </footer>
      <div className="floating-social" aria-label="Contact Chai and Co.">
        <Button asChild variant="whatsapp" size="icon">
          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp the café"
            title="WhatsApp the café"
          >
            <MessageCircle />
          </a>
        </Button>
        <Button asChild variant="social" size="icon">
          <a href={`tel:${phone}`} aria-label="Call the café" title="Call the café">
            <Phone />
          </a>
        </Button>
        <Button asChild variant="social" size="icon">
          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Instagram"
            title="Visit Instagram"
          >
            <Instagram />
          </a>
        </Button>
      </div>
    </>
  );
}
export function PageTop({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-top">
      <span className="section-label">{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
export function ReservationCTA() {
  return (
    <section className="cta-band">
      <span className="section-label">A seat. A sip. A little time.</span>
      <h2>
        Your next good conversation
        <br />
        starts here.
      </h2>
      <p>Bring your people. We’ll look forward to seeing you.</p>
      <Button asChild variant="cafe">
        <Link to="/reservations">
          Reserve a Table <ArrowUpRight />
        </Link>
      </Button>
    </section>
  );
}
export function InfoStrip() {
  return (
    <div className="strip">
      <span>
        <MapPin /> Your neighbourhood café in Durg
      </span>
      <span>
        <Clock /> Slow down. Sip a little.
      </span>
      <span>Good company, one cup at a time.</span>
    </div>
  );
}
