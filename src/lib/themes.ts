import type { DomainId } from "../data/site";

/*
  Thèmes visuels par domaine d'expertise.
  Les classes sont écrites en toutes lettres afin que Tailwind
  puisse les détecter et les générer.
*/
export interface DomainTheme {
  /** Texte coloré */
  text: string;
  /** Fond plein coloré */
  bg: string;
  /** Fond doux (badges, pastilles d'icônes) */
  bgSoft: string;
  /** Bordure colorée */
  border: string;
  /** Bordure colorée au survol */
  borderHover: string;
  /** Dégradé de fond (cartes de projets) */
  gradient: string;
  /** Lueur au survol */
  glowHover: string;
}

export const domainThemes: Record<DomainId, DomainTheme> = {
  development: {
    text: "text-agora-blue",
    bg: "bg-agora-blue",
    bgSoft: "bg-agora-blue/10",
    border: "border-agora-blue/30",
    borderHover: "hover:border-agora-blue/40",
    gradient: "from-agora-blue/25 via-agora-navy/30 to-ink",
    glowHover: "hover:shadow-[0_24px_70px_-24px_rgba(78,159,209,0.4)]",
  },
  design: {
    text: "text-agora-teal",
    bg: "bg-agora-teal",
    bgSoft: "bg-agora-teal/10",
    border: "border-agora-teal/30",
    borderHover: "hover:border-agora-teal/40",
    gradient: "from-agora-teal/25 via-agora-navy/30 to-ink",
    glowHover: "hover:shadow-[0_24px_70px_-24px_rgba(46,155,124,0.4)]",
  },
  communication: {
    text: "text-agora-amber",
    bg: "bg-agora-amber",
    bgSoft: "bg-agora-amber/10",
    border: "border-agora-amber/30",
    borderHover: "hover:border-agora-amber/40",
    gradient: "from-agora-amber/25 via-agora-navy/30 to-ink",
    glowHover: "hover:shadow-[0_24px_70px_-24px_rgba(242,169,59,0.4)]",
  },
  audiovisual: {
    text: "text-agora-purple",
    bg: "bg-agora-purple",
    bgSoft: "bg-agora-purple/10",
    border: "border-agora-purple/30",
    borderHover: "hover:border-agora-purple/40",
    gradient: "from-agora-purple/25 via-agora-navy/30 to-ink",
    glowHover: "hover:shadow-[0_24px_70px_-24px_rgba(139,123,184,0.4)]",
  },
};

export function getTheme(id: DomainId): DomainTheme {
  return domainThemes[id];
}
