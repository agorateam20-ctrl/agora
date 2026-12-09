import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "../../data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.scrollY + 150;
      const ids = ["accueil", "apropos", "expertises", "competences", "realisations", "documents", "chiffres", "objectifs", "contact"];
      const current = ids.reduce((found, id) => {
        const section = document.getElementById(id);
        return section && section.offsetTop <= marker ? id : found;
      }, "accueil");
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-inner" aria-label="Navigation principale">
        <a href="#accueil" className="nav-brand" onClick={() => setOpen(false)} aria-label="AGORA — accueil" aria-current={active === "accueil" ? "location" : undefined}>AG<span>O</span>RA<span className="brand-dot">.</span></a>
        <span className="nav-caption">COLLECTIF CRÉATIF<br />&amp; DIGITAL</span>
        <ul className="desktop-nav">
          {navLinks.filter(link => link.id !== "accueil" && link.id !== "contact").map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined}>{link.label}</a></li>)}
        </ul>
        <a className="nav-contact" href="#contact" aria-current={active === "contact" ? "location" : undefined}>Nous contacter <ArrowUpRight size={16} /></a>
        <button ref={toggleRef} type="button" className="nav-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      <div id="mobile-navigation" className="mobile-nav" hidden={!open}><ul>{navLinks.map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={17}/></a></li>)}</ul></div>
    </header>
  );
}
