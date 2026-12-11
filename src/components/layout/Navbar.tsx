import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, usePathname } from "../../lib/router";

const links = [
  { path: "/expertises", label: "Expertises" },
  { path: "/entites", label: "Entités" },
  { path: "/realisations", label: "Réalisations" },
  { path: "/a-propos", label: "À propos" },
  { path: "/documents", label: "Documents" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Navigation principale">
        <Link
          href="/"
          className="nav-brand"
          aria-label="AGORA — accueil"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <img src="/logo.svg" alt="" aria-hidden="true" />
          <span className="nav-brand-name">AGORA<span>.</span></span>
        </Link>
        <span className="nav-caption">COLLECTIF CRÉATIF<br />&amp; DIGITAL</span>

        <ul className="desktop-nav">
          {links.map((link) => (
            <li key={link.path}>
              <Link href={link.path} aria-current={isActive(link.path) ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          className="nav-contact"
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
        >
          Nous contacter <ArrowUpRight size={16} aria-hidden="true" />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation" className="mobile-nav" hidden={!open}>
        <ul>
          <li>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
              Accueil <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </li>
          {links.map((link) => (
            <li key={link.path}>
              <Link href={link.path} aria-current={isActive(link.path) ? "page" : undefined}>
                {link.label} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>
              Contact <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
