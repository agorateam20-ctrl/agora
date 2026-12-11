import { goals } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Goals() {
  return (
    <section id="objectifs" className="goals-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Objectifs & ambitions"
          title="Là où AGORA veut aller"
          description="Le collectif ne se repose jamais sur ses acquis : voici les ambitions qui guident chaque membre au quotidien."
        />
        <ol className="goals-list">
          {goals.map((goal, index) => (
            <li key={goal.title}>
              <Reveal className="goal-reveal" delay={0.04 * index}>
                <article className="goal-item">
                  <span className="goal-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="goal-icon"><goal.icon size={20} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div>
                    <h3>{goal.title}</h3>
                    <p>{goal.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
