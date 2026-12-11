import { Download, Eye, FileText, FolderOpen } from "lucide-react";
import { documents } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Documents() {
  return (
    <section id="documents" className="documents-section section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Documents"
          title="Les ressources du collectif"
          description="Présentations, supports et documents utiles d'AGORA — consultables et téléchargeables librement."
        />

        {documents.length > 0 ? (
          <div className="document-grid">
            {documents.map((doc, index) => (
              <Reveal key={doc.title} delay={0.05 * index}>
                <article className="document-card">
                  <span className="document-icon"><FileText size={22} aria-hidden="true" /></span>
                  {doc.tag && <span className="document-tag">{doc.tag}</span>}
                  <h3>{doc.title}</h3>
                  <p>{doc.description}</p>
                  <div className="document-actions">
                    <a href={doc.url} target="_blank" rel="noreferrer noopener" className="button-primary">
                      <Eye size={15} aria-hidden="true" /> Consulter
                    </a>
                    <a href={doc.url} download className="button-secondary">
                      <Download size={15} aria-hidden="true" /> Télécharger
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="documents-empty-wrap">
            <div className="documents-empty" role="status">
              <span className="document-icon"><FolderOpen size={27} aria-hidden="true" /></span>
              <h3>Les documents arrivent bientôt</h3>
              <p>
                Les documents officiels du collectif seront ajoutés dans cet espace dès qu'ils seront finalisés — aucune ressource fictive n'est présentée ici.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
