import { ArrowUpRight } from "lucide-react";
import { contact, domains, site } from "../../data/site";
import { Link } from "../../lib/router";
import { LogoMark } from "../Logo";

const navigation = [
  { href: "/expertises", label: "Expertises" },
  { href: "/entites", label: "Entités" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/documents", label: "Documents" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-brand-lockup" aria-label="AGORA — accueil">
              <LogoMark className="footer-logo-mark" aria-hidden="true" />
              <span>AGORA<span className="footer-brand-dot">.</span></span>
            </Link>
            <p>
              AGORA réunit développement, design, communication et audiovisuel pour donner vie à des projets numériques et créatifs.
            </p>
            <span className="footer-signature">{site.signature}</span>
          </div>

          <nav aria-label="Navigation de pied de page">
            <h2>Explorer</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2>Expertises</h2>
            <ul>
              {domains.map((domain) => (
                <li key={domain.id}><Link href="/expertises">{domain.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h2>Échangeons</h2>
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            ) : (
              <p>Les coordonnées seront publiées dès qu’elles seront disponibles.</p>
            )}
            {contact.socials.length > 0 && (
              <ul className="footer-socials">
                {contact.socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.url} target="_blank" rel="noreferrer noopener" aria-label={social.label}>
                      {social.icon ? <social.icon size={17} aria-hidden="true" /> : social.label.charAt(0)}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link className="footer-contact-link" href="/contact">
              Contacter AGORA <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} AGORA — Collectif créatif &amp; digital. Tous droits réservés.</p>
          <Link href="/">Des talents. Des idées. Des solutions.</Link>
        </div>
      </div>
    </footer>
  );
}
