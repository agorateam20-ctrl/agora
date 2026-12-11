import { domains, projects, skills, site } from "../../data/site";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";

export function Stats() {
  const skillCount = Object.values(skills).reduce((total, list) => total + list.length, 0);
  const stats = [
    { value: site.members, suffix: "+", label: "Membres du collectif" },
    { value: domains.length, suffix: "", label: "Domaines d'expertise" },
    { value: projects.length, suffix: "", label: "Projets présentés" },
    { value: skillCount, suffix: "", label: "Compétences mobilisées" },
  ];

  return (
    <section id="chiffres" className="stats-section" aria-label="Chiffres clés du collectif">
      <div className="site-container">
        <Reveal>
          <dl className="stats-list">
            {stats.map((stat, index) => (
              <div className="stat-item" key={stat.label}>
                <dt><span className="stat-index" aria-hidden="true">0{index + 1}</span>{stat.label}</dt>
                <dd><Counter value={stat.value} suffix={stat.suffix} /></dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <p className="stats-note">Chiffres indicatifs du collectif, mis à jour au fil de l'aventure.</p>
      </div>
    </section>
  );
}
