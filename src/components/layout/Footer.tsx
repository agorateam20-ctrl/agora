import { navLinks, domains, site, contact } from "../../data/site";
import { LogoMark, Wordmark } from "../Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink-soft">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-agora-blue/60 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Présentation */}
          <div>
            <a href="#accueil" className="inline-flex items-center gap-2.5">
              <LogoMark className="h-11 w-11" />
              <Wordmark className="text-2xl text-white" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              AGORA est un collectif de jeunes talents qui réunit développement,
              design, communication et audiovisuel pour donner vie à des projets
              numériques et créatifs.
            </p>
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-agora-blue/80">
              {site.signature}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation de pied de page">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Expertises */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Expertises
            </h3>
            <ul className="mt-5 space-y-2.5">
              {domains.map((domain) => (
                <li key={domain.id}>
                  <a
                    href="#expertises"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {domain.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & réseaux */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Contact
            </h3>
            <div className="mt-5 space-y-2.5 text-sm text-slate-400">
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="block transition-colors hover:text-white"
                >
                  {contact.email}
                </a>
              ) : (
                <p>Coordonnées bientôt disponibles.</p>
              )}
              {contact.socials.length > 0 ? (
                <ul className="flex gap-3 pt-2">
                  {contact.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {social.icon ? <social.icon className="h-4 w-4" /> : social.label.charAt(0)}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pt-1">Réseaux sociaux à venir.</p>
              )}
              <a
                href="#contact"
                className="mt-3 inline-block text-sm font-medium text-agora-blue transition-colors hover:text-white"
              >
                Écrire au collectif →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {year} AGORA — Collectif créatif &amp; digital. Tous droits réservés.
          </p>
          <p className="text-xs text-slate-400">{site.signature}</p>
        </div>
      </div>
    </footer>
  );
}
