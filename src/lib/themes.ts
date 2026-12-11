import type { DomainId } from "../data/site";

/** One restrained accent keeps every expertise detail in AGORA's blue palette. */
export interface DomainTheme {
  text: string;
  bgSoft: string;
}

const blueTheme: DomainTheme = {
  text: "text-agora-blue",
  bgSoft: "bg-agora-blue/10",
};

export const domainThemes: Record<DomainId, DomainTheme> = {
  development: blueTheme,
  design: blueTheme,
  communication: blueTheme,
  audiovisual: blueTheme,
};

export function getTheme(id: DomainId): DomainTheme {
  return domainThemes[id];
}
