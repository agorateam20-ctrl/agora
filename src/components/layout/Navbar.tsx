import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "../../data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("accueil");
  useEffect(() => {
    const sections = navLinks.map(link => document.getElementById(link.id)).filter((section): section is HTMLElement => !!section);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Navigation principale">
        <a href="#accueil" className="nav-brand" onClick={() => setOpen(false)}>AG<span>O</span>RA<span className="brand-dot">.</span></a>
        <span className="nav-caption">COLLECTIF CRÉATIF<br />&amp; DIGITAL</span>
        <ul className="desktop-nav">
          {navLinks.filter(link => link.id !== 'accueil' && link.id !== 'contact').map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined}>{link.label}</a></li>)}
        </ul>
        <a className="nav-contact" href="#contact">Nous contacter <ArrowUpRight size={16} /></a>
        <button className="nav-toggle" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="mobile-nav"><ul>{navLinks.map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={17}/></a></li>)}</ul></div>}
    </header>
  );
}
