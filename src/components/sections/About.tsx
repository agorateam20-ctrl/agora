import { processSteps, values } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return <section id="apropos" className="about-section section-pad"><div className="site-container">
    <SectionHeading eyebrow="À propos" title="Un collectif, quatre expertises, une même ambition" description="AGORA, c'est d'abord une rencontre : celle de profils différents qui ont décidé de créer ensemble plutôt que séparément." />
    <div className="about-intro"><div className="about-symbol" aria-hidden="true">✳<span>DES TALENTS<br/>DES IDÉES<br/>DES SOLUTIONS</span></div><div className="about-copy"><p><strong>AGORA</strong> est un collectif de jeunes talents réunis autour d'une passion commune : le digital et la création. Développeurs, graphistes, communicants et monteurs vidéo travaillent main dans la main pour concevoir des projets complets — de l'idée d'origine jusqu'au livrable final.</p><div className="about-purpose"><div><span>01 / NOTRE MISSION</span><h3>Notre mission</h3><p>Mettre en commun nos compétences pour créer des solutions numériques, visuelles et créatives qui ont du sens — et donner à chaque projet une vraie identité.</p></div><div><span>02 / NOTRE VISION</span><h3>Notre vision</h3><p>Devenir un collectif de référence où chaque talent grandit, où les idées circulent librement et où le digital se construit ensemble.</p></div></div></div></div>
    <div className="about-subsection"><div className="subsection-title"><span>LA MÉTHODE / 01—04</span><h3>Notre manière<br/>de travailler<span>.</span></h3></div><ol className="process-grid">{processSteps.map((step,i) => <li key={step.title}><span>0{i+1}</span><h4>{step.title}</h4><p>{step.text}</p></li>)}</ol></div>
    <div className="about-subsection values-wrap"><div className="subsection-title"><span>CE QUI NOUS ANIME</span><h3>Nos valeurs<span>.</span></h3></div><div className="values-grid">{values.map((value,i) => <div key={value.title}><span>0{i+1} /</span><h4>{value.title}</h4><p>{value.text}</p></div>)}</div></div>
  </div></section>;
}
