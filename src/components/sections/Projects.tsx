import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectFilters, projects } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";

export function Projects() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? projects : projects.filter(project => project.category === filter);
  return <section id="realisations" className="projects-section section-pad"><div className="site-container">
    <SectionHeading eyebrow="Réalisations" title="Nos projets, notre vitrine" description="Chaque réalisation est une preuve concrète du travail du collectif. De nouveaux projets rejoindront cette galerie au fil de l'aventure." />
    <div className="project-filters" role="group" aria-label="Filtrer les réalisations par domaine">{projectFilters.map(item => <button key={item.id} onClick={() => setFilter(item.id)} aria-pressed={filter === item.id}>{item.label}</button>)}</div>
    {visible.length > 0 && <div className="project-category"><span>01 / RÉALISATIONS</span><div><h3>{visible.every(project => project.tags.includes("Application web")) ? "Applications web" : "Projets du collectif"}</h3><p>{visible.every(project => project.tags.includes("Application web")) ? "Des outils numériques conçus et développés par le collectif." : "Les réalisations du collectif AGORA."}</p></div></div>}
    <div className="project-grid">{visible.map((project, index) => <article className="project-item" key={project.id}>
      <a href={project.url} target="_blank" rel="noreferrer noopener" className={`project-image project-image-${index}`} aria-label={`Découvrir ${project.title}`}><img src={project.id === 'agora-cards' ? '/agora-cards.png' : project.id === 'agora-factu' ? '/agora-factures.png' : '/logo.svg'} alt="" /><span><ArrowUpRight size={23}/></span></a>
      <div className="project-meta"><span>{projectFilters.find(f => f.id === project.category)?.label}</span><span>0{index + 1} / 0{projects.length}</span></div>
      <div className="project-info"><div><h3>{project.title}</h3><p>{project.description}</p><ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><a href={project.url} target="_blank" rel="noreferrer noopener">Découvrir le projet <ArrowUpRight size={17}/></a></div>
    </article>)}</div>
    {visible.length === 0 && <div className="project-empty"><p>Aucune réalisation dans cette catégorie pour le moment.</p><p>Le collectif travaille sur de nouveaux projets — cette espace accueillera prochainement les créations des autres pôles.</p></div>}
    <p className="project-note">Cette galerie est conçue pour accueillir facilement les prochaines réalisations du collectif.</p>
  </div></section>;
}
