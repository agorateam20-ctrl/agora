import { goals } from "../../data/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Goals() {
  return (
    <section id="objectifs" className="relative overflow-hidden bg-ink-soft py-24 sm:py-28">
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-agora-amber/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Objectifs & ambitions"
          title="Là où AGORA veut aller"
          description="Le collectif ne se repose jamais sur ses acquis : voici les ambitions qui guident chaque membre au quotidien."
          align="left"
        />

        <ol className="relative mt-16 space-y-6">
          {/* Ligne verticale graduée */}
          <span
            className="absolute left-[1.4rem] top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-agora-blue via-agora-purple to-agora-amber opacity-40 sm:block"
            aria-hidden="true"
          />

          {goals.map((goal, i) => (
            <li
              key={goal.title}
              className="group relative flex flex-col gap-4 sm:ml-16 sm:flex-row sm:items-start sm:gap-6"
            >
              {/* Pastille sur la ligne */}
              <span
                className="absolute -left-16 top-2 hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-ink font-display text-sm font-bold text-white transition-colors group-hover:border-agora-blue/50 sm:flex"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <Reveal delay={0.05 * i} className="flex-1">
                <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:translate-x-1 hover:border-white/20">
                  <span
                    className="pointer-events-none absolute -right-3 -top-5 select-none font-display text-6xl font-extrabold text-white/5 sm:hidden"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-agora-indigo/40 to-agora-blue/20 text-agora-blue transition-transform duration-300 group-hover:scale-110">
                      <goal.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold">{goal.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {goal.text}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
