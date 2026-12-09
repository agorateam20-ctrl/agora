import { Download, FileText, FolderOpen, Eye } from "lucide-react";
import { documents } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Documents() {
  return (
    <section id="documents" className="relative overflow-hidden py-24 sm:py-28">
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[24rem] w-[24rem] rounded-full bg-agora-teal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Documents"
          title="Les ressources du collectif"
          description="Présentations, supports et documents utiles d'AGORA — consultables et téléchargeables librement."
        />

        {documents.length > 0 ? (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc, i) => (
              <Reveal key={doc.title} delay={0.06 * i}>
                <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-agora-blue/40 hover:shadow-[0_24px_70px_-24px_rgba(78,159,209,0.4)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-agora-blue/10 text-agora-blue">
                    <FileText className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{doc.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {doc.description}
                  </p>
                  <div className="mt-6 flex gap-3">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-agora-indigo to-agora-blue px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:scale-105"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Consulter
                    </a>
                    <a
                      href={doc.url}
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Télécharger
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        ) : (
          /* État vide : affiché tant qu'aucun document n'a été ajouté
             dans src/data/site.ts (tableau documents) */
          <Reveal className="mt-16">
            <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 text-slate-500">
                <FolderOpen className="h-7 w-7" />
              </span>
              <h3 className="text-lg font-bold">Les documents arrivent bientôt</h3>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                Les documents officiels du collectif seront ajoutés dans cet
                espace dès qu'ils seront finalisés — aucune ressource fictive
                n'est présentée ici.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
