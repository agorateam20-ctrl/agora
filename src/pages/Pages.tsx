import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Megaphone,
  Palette,
} from "lucide-react";
import { domains, expertisePillars, projects, skills, site, type DomainId } from "../data/site";
import { Link } from "../lib/router";
import { projectImage } from "../lib/projectMedia";
import { About } from "../components/sections/About";
import { Contact } from "../components/sections/Contact";
import { Documents } from "../components/sections/Documents";
import { Expertise } from "../components/sections/Expertise";
import { Goals } from "../components/sections/Goals";
import { Hero } from "../components/sections/Hero";
import { Projects } from "../components/sections/Projects";
import { Skills } from "../components/sections/Skills";
import { Stats } from "../components/sections/Stats";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";

const entities = [
  {
    slug: "technique-tech",
    name: "Technique & tech",
    eyebrow: "01 / SYSTÈMES & INGÉNIERIE",
    short: "Des solutions numériques pensées pour être utiles, solides et accessibles.",
    intro: "Le pôle développement donne vie aux projets numériques du collectif : de la conception à la mise en ligne, avec des outils adaptés aux usages.",
    theme: "tech",
    icon: Code2,
    domainIds: ["development"] as DomainId[],
  },
  {
    slug: "art",
    name: "Art",
    eyebrow: "02 / IMAGE & EXPRESSION",
    short: "Des univers visuels qui donnent une identité singulière aux projets.",
    intro: "L'entité art réunit les savoir-faire graphiques et audiovisuels documentés chez AGORA : identité, supports, interfaces et formats en mouvement.",
    theme: "art",
    icon: Palette,
    domainIds: ["design", "audiovisual"] as DomainId[],
  },
  {
    slug: "communication",
    name: "Communication",
    eyebrow: "03 / STRATÉGIE & TRANSMISSION",
    short: "Des messages cohérents, des contenus et une présence digitale construite avec intention.",
    intro: "Le pôle communication accompagne la prise de parole des projets, de la stratégie éditoriale à l'animation des présences numériques.",
    theme: "communication",
    icon: Megaphone,
    domainIds: ["communication"] as DomainId[],
  },
];

function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <header className="page-intro">
      <div className="site-container">
        <p className="page-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-lede">{text}</p>
      </div>
    </header>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />

      <section id="collectif" className="home-about section-pad">
        <div className="site-container home-about-grid">
          <div className="home-about-aside">
            <p className="section-kicker">Une approche collective</p>
            <p className="home-about-count"><span>{site.members}+</span> talents réunis</p>
            <span className="home-about-location">Bénin · ouvert sur le monde</span>
          </div>
          <div>
            <h2>Un collectif, quatre expertises, une même ambition.</h2>
            <p>
              AGORA est un collectif de jeunes talents réunis autour du digital et de la création. Les compétences se croisent pour concevoir des projets numériques, visuels et créatifs qui ont du sens.
            </p>
            <Link className="text-link" href="/a-propos">
              En savoir plus sur AGORA <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-expertise section-pad">
        <div className="site-container">
          <SectionHeading
            eyebrow="Nos expertises"
            title="Trois pôles. Une chaîne de création complète."
            description="Des savoir-faire qui se croisent, du premier échange à la livraison."
          />
          <div className="home-pillar-grid">
            {expertisePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const pillarDomains = pillar.domainIds.map((id) => domains.find((domain) => domain.id === id)!);
              return (
                <Reveal key={pillar.id} delay={index * 0.06}>
                  <article className="home-pillar">
                    <span className="home-pillar-index">0{index + 1} / 03</span>
                    <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{pillar.name}</h3>
                    <ul>
                      {pillarDomains.map((domain) => <li key={domain.id}>{domain.name}</li>)}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="section-end-link">
            <Link className="text-link text-link-light" href="/expertises">
              Explorer les expertises <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-projects section-pad">
        <div className="site-container">
          <SectionHeading
            eyebrow="Projets internes / Sélection de réalisations"
            title="Des idées mises en œuvre."
            description="Deux applications web développées et déployées par le collectif sont présentées dans notre portfolio."
          />
          <Reveal className="home-project-grid">
            {projects.map((project, index) => (
              <Link
                href={`/realisations/${project.id}`}
                className={`home-project-card home-project-${index + 1}`}
                key={project.id}
              >
                <div className="home-project-image">
                  <img src={projectImage(project)} alt={`Aperçu de ${project.title}`} loading="lazy" decoding="async" />
                  <span className="home-project-launch" aria-hidden="true"><ArrowUpRight size={18} /></span>
                  <span className="home-project-label">PROJET DU COLLECTIF</span>
                </div>
                <p>{project.tags.join(" · ")}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </Link>
            ))}
          </Reveal>
          <div className="section-end-link">
            <Link className="text-link" href="/realisations">
              Toutes les réalisations <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-entities section-pad">
        <div className="site-container">
          <SectionHeading
            eyebrow="Nos entités"
            title="Trois univers. Un même collectif."
            description="Des approches distinctes, réunies pour donner forme à des projets complets."
          />
          <Reveal className="entity-preview-grid">
            {entities.map((entity, index) => (
              <Link key={entity.slug} href={`/entites/${entity.slug}`} className={`entity-card entity-${entity.theme}`}>
                <span className="entity-card-index">0{index + 1}</span>
                <entity.icon size={25} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p>{entity.eyebrow}</p>
                  <h3>{entity.name}</h3>
                  <span>{entity.short}</span>
                </div>
                <ArrowUpRight className="entity-arrow" size={20} aria-hidden="true" />
              </Link>
            ))}
          </Reveal>
          <div className="section-end-link">
            <Link className="text-link" href="/entites">
              Voir les trois entités <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="site-container home-cta-inner">
          <div>
            <p className="section-kicker">Vous avez une idée ?</p>
            <h2>Faisons-la avancer.</h2>
          </div>
          <Link className="button-light" href="/contact">
            Parler de votre projet <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Le collectif / 01" title="Créer ensemble, avec intention." text="Découvrez la mission, la vision, la méthode et les valeurs qui guident le collectif AGORA." />
      <About />
      <Stats />
      <Goals />
    </>
  );
}

export function ExpertisePage() {
  return (
    <>
      <PageIntro
        eyebrow="Savoir-faire / 02"
        title="Des expertises qui se complètent."
        text="Trois pôles éditoriaux et quatre domaines documentés, réunis pour accompagner les projets de leur conception à leur mise en ligne."
      />
      <Expertise />
      <Skills />
      <div className="page-bottom-cta">
        <Link className="text-link" href="/entites">Découvrir les entités <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </>
  );
}

export function EntitiesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Le collectif / 03"
        title="Trois entités, une même énergie."
        text="Chaque entité porte un univers et des savoir-faire spécifiques. Ensemble, elles s’appuient sur les expertises réellement présentes au sein d’AGORA."
      />
      <section className="entities-directory section-pad">
        <div className="site-container">
          {entities.map((entity, index) => (
            <Reveal key={entity.slug} delay={index * 0.05}>
              <article className={`entity-feature entity-${entity.theme}`}>
                <div className="entity-feature-art" aria-hidden="true">
                  <span>0{index + 1}</span>
                  <entity.icon size={48} strokeWidth={1.1} />
                  <div className="entity-art-lines" />
                </div>
                <div className="entity-feature-copy">
                  <p className="page-eyebrow">{entity.eyebrow}</p>
                  <h2>{entity.name}</h2>
                  <p className="entity-feature-lede">{entity.short}</p>
                  <p>{entity.intro}</p>
                  <div className="entity-domain-tags">
                    {entity.domainIds.map((id) => {
                      const domain = domains.find((item) => item.id === id)!;
                      return <span key={id}>{domain.name}</span>;
                    })}
                  </div>
                  <Link className="text-link" href={`/entites/${entity.slug}`}>
                    Explorer cette entité <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export function EntityPage({ slug }: { slug: string }) {
  const entity = entities.find((item) => item.slug === slug);
  if (!entity) return <NotFoundPage />;
  const related = projects.filter((project) => entity.domainIds.includes(project.category));

  return (
    <div className={`entity-page entity-${entity.theme}`}>
      <header className="entity-hero">
        <div className="entity-hero-grid" aria-hidden="true" />
        <div className="site-container entity-hero-content">
          <Link href="/entites" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Toutes les entités</Link>
          <p className="page-eyebrow">{entity.eyebrow}</p>
          <entity.icon className="entity-hero-icon" size={38} strokeWidth={1.2} aria-hidden="true" />
          <h1>{entity.name}<span>.</span></h1>
          <p>{entity.intro}</p>
          <a className="entity-scroll" href="#domaines">Explorer l’entité <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <section id="domaines" className="entity-detail-section section-pad">
        <div className="site-container">
          <div className="entity-detail-heading">
            <p className="section-kicker">Son rôle dans AGORA</p>
            <h2>{entity.short}</h2>
            <p>Les informations ci-dessous reprennent les domaines, prestations et savoir-faire décrits dans le portfolio du collectif.</p>
          </div>
          <div className="entity-domain-list">
            {entity.domainIds.map((id, index) => {
              const domain = domains.find((item) => item.id === id)!;
              return (
                <article className="entity-domain" key={id}>
                  <span className="entity-domain-index">0{index + 1}</span>
                  <div className="entity-domain-copy">
                    <domain.icon size={22} strokeWidth={1.4} aria-hidden="true" />
                    <h3>{domain.name}</h3>
                    <p>{domain.short}</p>
                    {domain.description.map((paragraph) => <p className="domain-description" key={paragraph}>{paragraph}</p>)}
                  </div>
                  <ul className="entity-services">
                    {domain.services.map((service) => <li key={service}><Check size={14} aria-hidden="true" />{service}</li>)}
                  </ul>
                  <div className="domain-skills">
                    <span>Savoir-faire</span>
                    {skills[id].map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="entity-projects section-pad">
        <div className="site-container">
          <p className="section-kicker">Réalisations associées</p>
          <h2>Le travail en pratique.</h2>
          {related.length ? (
            <div className="entity-related-projects">
              {related.map((project) => (
                <Link href={`/realisations/${project.id}`} key={project.id}>
                  {project.title} <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ) : (
            <p className="entity-empty">Aucune réalisation de cette entité n’est actuellement référencée dans le portfolio.</p>
          )}
          <Link className="text-link" href="/realisations">
            Parcourir toutes les réalisations <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="entity-contact-cta">
        <div className="site-container">
          <p>Travailler avec {entity.name.toLowerCase()}</p>
          <Link className="button-light" href="/contact">Échanger avec AGORA <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}

export function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Portfolio / 04"
        title="Les réalisations d’AGORA."
        text="Parcourez les projets présentés par le collectif. Les informations affichées se limitent aux contenus et ressources actuellement disponibles."
      />
      <Projects />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.id === slug);
  if (!project) return <NotFoundPage />;
  const category = domains.find((item) => item.id === project.category);

  return (
    <article className="project-detail">
      <div className="site-container">
        <Link href="/realisations" className="back-link"><ArrowLeft size={15} aria-hidden="true" /> Toutes les réalisations</Link>
        <div className="project-detail-heading">
          <p className="page-eyebrow">{category?.name ?? "Réalisation"} / AGORA</p>
          <h1>{project.title}<span>.</span></h1>
          <p>{project.description}</p>
          <a className="button-primary" href={project.url} target="_blank" rel="noreferrer noopener">
            Visiter le projet <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="project-detail-visual">
          <img src={projectImage(project)} alt={`Aperçu de ${project.title}`} />
        </div>
        <div className="project-detail-facts">
          <div><span>Présentation</span><p>{project.description}</p></div>
          <div><span>Domaine</span><p>{category?.name ?? "Non précisé"}</p></div>
          <div><span>Informations disponibles</span><p>{project.tags.join(" · ")}</p></div>
        </div>
        <p className="project-detail-note">Aucune autre spécification technique ou fonctionnelle n’est publiée dans les données actuelles du portfolio.</p>
      </div>
    </article>
  );
}

export function DocumentsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Ressources / 06"
        title="Les ressources du collectif."
        text="Consultez les documents disponibles. Les ressources ne sont publiées que lorsqu’un fichier réel est fourni par AGORA."
      />
      <Documents />
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Échange / 07"
        title="Parlons de votre projet."
        text="Une idée à partager ou une collaboration à envisager ? Prenez contact avec le collectif."
      />
      <Contact />
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="site-container">
        <p className="page-eyebrow">Erreur / 404</p>
        <h1>Cette page n’existe pas<span>.</span></h1>
        <p>Le lien a peut-être changé. Retrouvez les pages du collectif depuis l’accueil.</p>
        <Link className="button-primary" href="/">Retour à l’accueil <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
