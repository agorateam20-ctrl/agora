import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projectFilters, projects } from "../../data/site";
import { Link } from "../../lib/router";
import { projectImage } from "../../lib/projectMedia";
import { SectionHeading } from "../ui/SectionHeading";

function readFilter() {
  const value = new URLSearchParams(window.location.search).get("categorie");
  return projectFilters.some((filter) => filter.id === value) ? value! : "all";
}

export function Projects() {
  const [filter, setFilter] = useState(readFilter);

  useEffect(() => {
    const sync = () => setFilter(readFilter());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const choose = (value: string) => {
    setFilter(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("categorie");
    else url.searchParams.set("categorie", value);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter);
  const selectedLabel = projectFilters.find((item) => item.id === filter)?.label;

  return (
    <section id="realisations" className="projects-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Projets du collectif"
          title="Des idées mises en œuvre"
          description="Deux applications web développées et déployées par le collectif sont présentées dans notre portfolio."
        />

        <div className="project-filters" role="group" aria-label="Filtrer les réalisations par domaine">
          {projectFilters.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => choose(item.id)}
              aria-pressed={filter === item.id}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="filter-result" aria-live="polite">
          {visible.length} {visible.length === 1 ? "projet" : "projets"} · {selectedLabel}
        </p>

        {visible.length > 0 ? (
          <div className="project-grid">
            {visible.map((project, index) => (
              <article className={`project-item project-item-${index + 1}`} key={project.id}>
                <Link
                  href={`/realisations/${project.id}`}
                  className="project-image"
                  aria-label={`Voir la présentation de ${project.title}`}
                >
                  <img src={projectImage(project)} alt={`Aperçu de ${project.title}`} loading="lazy" decoding="async" />
                  <span aria-hidden="true"><ArrowUpRight size={21} /></span>
                </Link>
                <div className="project-meta">
                  <span>{projectFilters.find((item) => item.id === project.category)?.label}</span>
                  <span>{String(index + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}</span>
                </div>
                <div className="project-info">
                  <div className="project-info-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                  </div>
                  <div className="project-card-links">
                    <Link href={`/realisations/${project.id}`}>
                      Présentation du projet <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a href={project.url} target="_blank" rel="noreferrer noopener">
                      Visiter <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="project-empty" role="status">
            <p>Aucune réalisation n’est actuellement référencée dans cette catégorie.</p>
            <p>Les filtres reflètent uniquement les projets présents dans les données du collectif.</p>
          </div>
        )}
        <p className="project-note">Cette galerie évoluera à mesure que de nouvelles réalisations documentées seront ajoutées.</p>
      </div>
    </section>
  );
}
