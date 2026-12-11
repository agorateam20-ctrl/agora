import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { domains, expertisePillars, type Domain, type ExpertisePillar } from "../../data/site";
import { getTheme } from "../../lib/themes";
import { Link } from "../../lib/router";
import { Modal } from "../ui/Modal";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Expertise() {
  const [selected, setSelected] = useState<Domain | null>(null);

  return (
    <section id="expertises" className="expertise-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Domaines d'expertise"
          title="Trois pôles, quatre domaines de pratique"
          description="Les expertises documentées chez AGORA se complètent : développement, création graphique et audiovisuelle, communication digitale."
        />

        <div className="expertise-pillar-list">
          {expertisePillars.map((pillar, index) => (
            <Reveal key={pillar.id} delay={index * 0.05}>
              <ExpertisePillarRow
                pillar={pillar}
                index={index}
                onSelect={setSelected}
              />
            </Reveal>
          ))}
        </div>
      </div>
      <DomainModal domain={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ExpertisePillarRow({
  pillar,
  index,
  onSelect,
}: {
  pillar: ExpertisePillar;
  index: number;
  onSelect: (domain: Domain) => void;
}) {
  const Icon = pillar.icon;
  const pillarDomains = pillar.domainIds
    .map((id) => domains.find((domain) => domain.id === id))
    .filter((domain): domain is Domain => Boolean(domain));

  return (
    <article className="expertise-pillar-row">
      <span className="expertise-number">0{index + 1} / 03</span>
      <div className="expertise-pillar-title">
        <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
        <h3>{pillar.name}</h3>
      </div>
      <div className="expertise-domain-list">
        {pillarDomains.map((domain) => (
          <div className="expertise-domain-item" key={domain.id}>
            <div>
              <h4>{domain.name}</h4>
              <p>{domain.short}</p>
            </div>
            <button
              type="button"
              onClick={() => onSelect(domain)}
              aria-haspopup="dialog"
              aria-label={`En savoir plus : ${domain.name}`}
            >
              <span>En savoir plus</span><ArrowUpRight size={17} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </article>
  );
}

function DomainModal({ domain, onClose }: { domain: Domain | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  if (!domain) return null;
  const theme = getTheme(domain.id);

  return (
    <Modal open={domain !== null} onClose={onClose} title={`Expertise : ${domain.name}`}>
      <div className="modal-domain-header">
        <motion.span
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0 : 0.28, delay: 0.04 }}
          className={`modal-domain-icon ${theme.bgSoft} ${theme.text}`}
        >
          <domain.icon size={26} aria-hidden="true" />
        </motion.span>
        <div>
          <p className={`modal-eyebrow ${theme.text}`}>Domaine d'expertise</p>
          <h3>{domain.name}</h3>
        </div>
      </div>

      <div className="modal-domain-description">
        {domain.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>

      <h4 className="modal-section-title">Nos prestations</h4>
      <ul className="modal-service-list">
        {domain.services.map((service) => (
          <li key={service}><Check size={15} className={theme.text} aria-hidden="true" />{service}</li>
        ))}
      </ul>

      <h4 className="modal-section-title">Outils &amp; savoir-faire</h4>
      <ul className="modal-tool-list">
        {domain.tools.map((tool) => <li key={tool} className={theme.bgSoft}>{tool}</li>)}
      </ul>

      <div className="modal-actions">
        <Link href="/contact" onClick={onClose} className="button-primary">
          Discuter de votre projet <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link href="/realisations" onClick={onClose} className="button-secondary">
          Voir nos réalisations
        </Link>
      </div>
    </Modal>
  );
}
