import type { Project } from "../data/site";

/** Local preview assets for the projects already published by AGORA. */
export function projectImage(project: Pick<Project, "id">) {
  if (project.id === "agora-cards") return "/agora-cards.png";
  if (project.id === "agora-factu") return "/agora-factures.png";
  return "/logo.svg";
}
