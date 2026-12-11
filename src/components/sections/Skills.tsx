import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { domains, skills, type DomainId } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";

export function Skills() {
  const [active, setActive] = useState<DomainId>(domains[0].id);
  const domain = domains.find((item) => item.id === active) ?? domains[0];

  return (
    <section id="competences" className="skills-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Compétences"
          title="Ce que le collectif sait faire"
          description="Les technologies, outils et savoir-faire mobilisés au quotidien par les membres d'AGORA, organisés par domaine."
        />
        <div className="skills-layout">
          <div className="skills-tabs" role="group" aria-label="Domaines de compétences">
            {domains.map((item, index) => (
              <button
                type="button"
                key={item.id}
                id={`tab-${item.id}`}
                aria-pressed={active === item.id}
                aria-controls="skills-panel"
                onClick={() => setActive(item.id)}
              >
                <span className="tab-number">0{index + 1}</span>
                <span>{item.name}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="skills-panel" id="skills-panel" aria-labelledby={`tab-${domain.id}`}>
            <div className="skills-panel-heading">
              <div>
                <span className="mini-label">SAVOIR-FAIRE / 0{domains.indexOf(domain) + 1}</span>
                <h3>{domain.name}</h3>
              </div>
              <span className="skill-count">{skills[domain.id].length} savoir-faire mis en avant</span>
            </div>
            <ul className="skills-list">
              {skills[domain.id].map((skill, index) => (
                <li key={skill}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{skill}</strong>
                  <span className="skill-plus" aria-hidden="true">↗</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
