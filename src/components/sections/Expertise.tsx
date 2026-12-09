import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { domains, type Domain } from "../../data/site";
import { getTheme } from "../../lib/themes";
import { SectionHeading } from "../ui/SectionHeading";
import { Modal } from "../ui/Modal";
import { Link } from "../../lib/router";

export function Expertise() {
  const [selected, setSelected] = useState<Domain | null>(null);
  return <section id="expertises" className="expertise-section section-pad"><div className="site-container">
    <SectionHeading eyebrow="Domaines d'expertise" title="Quatre pôles, une chaîne de création complète" description="Chaque domaine est porté par des membres dédiés — et chaque projet combine plusieurs expertises du collectif." />
    <div className="expertise-list">{domains.map((domain, i) => <article className="expertise-row" key={domain.id}>
      <span className="expertise-number">0{i + 1} / 04</span>
      <div className="expertise-title"><domain.icon size={25} strokeWidth={1.4}/><h3>{domain.name}</h3><p>{domain.short}</p></div>
      <ul>{domain.services.slice(0, 3).map(service => <li key={service}>{service}</li>)}</ul>
      <button onClick={() => setSelected(domain)} aria-haspopup="dialog" aria-label={`En savoir plus : ${domain.name}`}><ArrowRight size={20}/><span>En savoir plus</span></button>
    </article>)}</div>
  </div><DomainModal domain={selected} onClose={() => setSelected(null)} /></section>;
}

function DomainModal({ domain, onClose }: { domain: Domain | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  if (!domain) return null;
  const theme = getTheme(domain.id);

  return (
    <Modal open={domain !== null} onClose={onClose} title={`Expertise : ${domain.name}`}>
      <div className="flex items-center gap-4">
        <motion.span
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${theme.bgSoft} ${theme.text}`}
        >
          <domain.icon className="h-7 w-7" />
        </motion.span>
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${theme.text}`}>
            Domaine d'expertise
          </p>
          <h3 className="mt-1 text-xl font-bold sm:text-2xl">{domain.name}</h3>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-400">
        {domain.description.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-white">
        Nos prestations
      </h4>
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {domain.services.map((service) => (
          <li key={service} className="flex items-start gap-2.5 text-sm text-slate-300">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${theme.text}`} aria-hidden="true" />
            {service}
          </li>
        ))}
      </ul>

      <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.15em] text-white">
        Outils &amp; savoir-faire
      </h4>
      <ul className="mt-4 flex flex-wrap gap-2">
        {domain.tools.map((tool) => (
          <li
            key={tool}
            className={`rounded-full px-3 py-1.5 text-xs font-medium ${theme.bgSoft} text-slate-200`}
          >
            {tool}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
        <Link
          href="/contact"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-agora-indigo to-agora-blue px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
        >
          Discuter de votre projet
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/realisations"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Voir nos réalisations
        </Link>
      </div>
    </Modal>
  );
}
