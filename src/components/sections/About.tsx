import { ArrowUpRight } from "lucide-react";
import { domains, expertisePillars, processSteps, site, values } from "../../data/site";
import { LogoMark } from "../Logo";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="apropos" className="about-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="À propos"
          title="Un collectif, quatre expertises, une même ambition"
          description="AGORA, c'est d'abord une rencontre : celle de profils différents qui ont décidé de créer ensemble plutôt que séparément."
        />

        <Reveal className="about-intro">
          <div className="about-symbol" aria-hidden="true">
            <LogoMark className="about-logo-mark" aria-hidden="true" />
            <span>DES TALENTS<br />DES IDÉES<br />DES SOLUTIONS</span>
          </div>
          <div className="about-copy">
            <p>
              <strong>AGORA</strong> est un collectif de jeunes talents réunis autour d'une passion commune : le digital et la création. Développeurs, graphistes, communicants et monteurs vidéo travaillent main dans la main pour concevoir des projets complets — de l'idée d'origine jusqu'au livrable final.
            </p>
            <div className="about-purpose">
              <article>
                <span>01 / NOTRE MISSION</span>
                <h3>Notre mission</h3>
                <p>Mettre en commun nos compétences pour créer des solutions numériques, visuelles et créatives qui ont du sens — et donner à chaque projet une vraie identité.</p>
              </article>
              <article>
                <span>02 / NOTRE VISION</span>
                <h3>Notre vision</h3>
                <p>Devenir un collectif de référence où chaque talent grandit, où les idées circulent librement et où le digital se construit ensemble.</p>
              </article>
            </div>
          </div>
        </Reveal>

        <Reveal className="about-team-reveal">
          <section className="about-team" aria-labelledby="about-team-title">
            <div className="about-team-heading">
              <div>
                <p className="section-kicker">L'équipe / La complémentarité en pratique</p>
                <h3 id="about-team-title">Des talents réunis autour d'un même projet.</h3>
                <p>Les profils et compétences documentés au sein du collectif se croisent en trois pôles complémentaires.</p>
              </div>
              <div className="about-team-count">
                <span>{site.members}+</span>
                <small>Membres du collectif</small>
              </div>
            </div>
            <div className="about-team-poles">
              {expertisePillars.map((pillar, index) => (
                <article key={pillar.id}>
                  <span className="about-team-number">0{index + 1}</span>
                  <div>
                    <h4>{pillar.name}</h4>
                    <ul>
                      {pillar.domainIds.map((id) => {
                        const domain = domains.find((item) => item.id === id)!;
                        return <li key={id}>{domain.name}</li>;
                      })}
                    </ul>
                  </div>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </article>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal className="about-subsection">
          <div className="subsection-title">
            <span>LA MÉTHODE / 01—04</span>
            <h3>Notre manière<br />de travailler<span>.</span></h3>
          </div>
          <ol className="process-grid">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="about-subsection values-wrap">
          <div className="subsection-title">
            <span>CE QUI NOUS ANIME</span>
            <h3>Nos valeurs<span>.</span></h3>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <article key={value.title}>
                <span>0{index + 1} /</span>
                <h4>{value.title}</h4>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
