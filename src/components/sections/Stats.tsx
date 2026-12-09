import { domains, projects, skills, site } from "../../data/site";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";

export function Stats() {
  const skillCount = Object.values(skills).reduce((total, list) => total + list.length, 0);

  const stats = [
    { value: site.members, suffix: "+", label: "Membres du collectif" },
    { value: domains.length, suffix: "", label: "Domaines d'expertise" },
    { value: projects.length, suffix: "", label: "Projets présentés" },
    { value: skillCount, suffix: "", label: "Compétences mobilisées" },
  ];

  return (
    <section id="chiffres" className="relative overflow-hidden py-20" aria-label="Chiffres clés du collectif">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-6 py-12 sm:px-10">
            {/* Bandes lumineuses haut/bas */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-agora-blue/70 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-agora-purple/70 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-agora-indigo/10 blur-[100px]"
              aria-hidden="true"
            />

            <dl className="relative grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center"
                >
                  <dd className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-400 sm:text-sm">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <p className="mt-4 text-center text-[0.7rem] text-slate-400">
          Chiffres indicatifs du collectif, mis à jour au fil de l'aventure.
        </p>
      </div>
    </section>
  );
}
