/*
  ============================================================
  INTRODUCTION DU SITE — « tapis déroulant » du logotype AGORA
  ------------------------------------------------------------
  Overlay plein écran qui révèle le logotype lettre par lettre
  (A → G → O → R → A) sous un balayage lumineux horizontal,
  comme un tapis qui se déroule de gauche à droite. Une fois le
  mot révélé, l'overlay s'estompe et laisse place au contenu.

  - Ne s'affiche qu'une fois par session (sessionStorage).
  - Entièrement ignorée si l'utilisateur préfère réduire les
    animations (prefers-reduced-motion).
  - Fermeture immédiate au clic ou à la touche Échap : le
    contenu n'est jamais prisonnier de l'introduction.
  - Aucun verrouillage du défilement (l'overlay est fixe et
    couvre l'écran, sans toucher à body.overflow).
  ============================================================
*/

import { useLayoutEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LogoEye } from "./Logo";

/* Marqueur de session : évite de rejouer l'intro à chaque navigation */
const SESSION_FLAG = "agora-intro-played";

const START_DELAY = 0.3; // délai avant le début du déroulé (s)
const LETTER_STEP = 0.22; // décalage entre deux lettres (s)
const LETTER_DURATION = 0.55; // durée de révélation d'une lettre (s)
const HOLD = 0.45; // temps de maintien après la dernière lettre (s)

/* Fenêtre totale de révélation : le balayage suit exactement le rythme des lettres */
const SWEEP_DURATION = 4 * LETTER_STEP + LETTER_DURATION;
const PLAY_MS = (START_DELAY + SWEEP_DURATION + HOLD) * 1000;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Letter = { kind: "char"; value: string } | { kind: "eye" };

/* Les cinq unités du logotype : A · G · O (l'œil indigo) · R · A */
const LETTERS: Letter[] = [
  { kind: "char", value: "A" },
  { kind: "char", value: "G" },
  { kind: "eye" },
  { kind: "char", value: "R" },
  { kind: "char", value: "A" },
];

interface IntroProps {
  /**
   * Appelé quand l'intro doit disparaître (fin naturelle, skip ou
   * reduced-motion). `played` vaut true si l'utilisateur a réellement
   * vu (au moins une partie de) l'animation — permet de synchroniser
   * l'entrée du contenu avec la sortie de l'overlay.
   */
  onFinish: (played: boolean) => void;
}

export function Intro({ onFinish }: IntroProps) {
  const reduce = useReducedMotion();
  /* Garde-fou : la sortie n'est déclenchée qu'une seule fois */
  const startedRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useLayoutEffect(() => {
    const finish = (played: boolean) => {
      if (startedRef.current) return;
      startedRef.current = true;
      /* Mémorise pour ne pas rejouer l'intro dans la même session */
      try {
        sessionStorage.setItem(SESSION_FLAG, "1");
      } catch {
        /* Stockage indisponible (navigation privée stricte) : l'intro rejouera, sans erreur */
      }
      onFinishRef.current(played);
    };

    /* Animations réduites : pas d'intro du tout, arrivée directe au contenu */
    if (reduce) {
      finish(false);
      return;
    }

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_FLAG) === "1";
    } catch {
      /* ignore */
    }
    if (alreadyPlayed) {
      finish(false);
      return;
    }

    /* Sortie automatique à la fin du déroulé */
    const timer = setTimeout(() => finish(true), PLAY_MS);

    /* Skip clavier */
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish(true);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce]);

  /* Rendu court-circuité : rien ne doit s'afficher en reduced-motion */
  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      onClick={() => onFinishRef.current(true)}
      className="fixed inset-0 z-[90] flex cursor-pointer items-center justify-center overflow-hidden bg-ink"
      exit={{ opacity: 0, transition: { duration: 0.5, delay: 0.15, ease: "easeInOut" } }}
    >
      {/* Halos discrets, dans les couleurs de la marque */}
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-agora-indigo/20 blur-[130px]"
      />
      <div
        className="pointer-events-none absolute -right-40 bottom-1/4 h-[28rem] w-[28rem] rounded-full bg-agora-blue/15 blur-[130px]"
      />

      {/* Le logotype qui se déroule */}
      <div className="relative select-none px-6 text-center">
        <div className="relative">
          <div className="flex items-center justify-center font-display font-extrabold leading-none text-white">
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                className="relative mx-[0.03em] inline-block text-[3.4rem] sm:text-7xl lg:text-[5.2rem]"
                initial={{ clipPath: "inset(-25% 100% -25% 0)", y: 10 }}
                animate={{ clipPath: "inset(-25% -10% -25% 0)", y: 0 }}
                exit={{
                  y: -30,
                  opacity: 0,
                  transition: { duration: 0.45, delay: i * 0.06, ease: EASE },
                }}
                transition={{
                  duration: LETTER_DURATION,
                  delay: START_DELAY + i * LETTER_STEP,
                  ease: EASE,
                }}
              >
                {letter.kind === "eye" ? (
                  <LogoEye className="-my-[0.18em] mx-[0.05em] inline-block h-[1.05em] w-[1.05em]" />
                ) : (
                  letter.value
                )}
              </motion.span>
            ))}
          </div>

          {/* Bord du tapis : la ligne-lumière qui balaie le mot */}
          <SweepLine />
        </div>

        {/* Signature, en rappel de l'identité */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          transition={{ duration: 0.7, delay: START_DELAY + SWEEP_DURATION * 0.75, ease: EASE }}
          className="mt-8 text-[0.65rem] font-medium uppercase tracking-[0.3em] text-slate-400 sm:text-xs"
        >
          Des talents · Des idées · Des solutions — le digital, ensemble.
        </motion.p>
      </div>

      {/* Indication de skip, discrète */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute inset-x-0 bottom-10 text-center text-[0.6rem] font-medium uppercase tracking-[0.3em] text-slate-600"
      >
        Cliquer pour entrer
      </motion.span>
    </motion.div>
  );
}

/**
 * Ligne-lumière horizontale qui traverse le logotype au rythme
 * exact de la révélation des lettres (mêmes délai et durée).
 * Deux couches : le fil net et son halo diffus.
 */
function SweepLine() {
  return (
    <>
      <motion.div
        className="pointer-events-none absolute left-0 top-[calc(50%-0.5px)] h-px w-full bg-gradient-to-r from-transparent via-agora-blue to-agora-amber"
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: [0, 1, 1, 0] }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{
          clipPath: { duration: SWEEP_DURATION, delay: START_DELAY, ease: "linear" },
          opacity: {
            duration: SWEEP_DURATION + 0.25,
            delay: START_DELAY,
            times: [0, 0.03, 0.85, 1],
            ease: "linear",
          },
        }}
      />
      <motion.div
        className="pointer-events-none absolute left-0 top-[calc(50%-4px)] h-2 w-full bg-gradient-to-r from-transparent via-agora-blue/40 to-agora-amber/40 blur-md"
        initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0 0% 0 0)", opacity: [0, 0.7, 0.7, 0] }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{
          clipPath: { duration: SWEEP_DURATION, delay: START_DELAY, ease: "linear" },
          opacity: {
            duration: SWEEP_DURATION + 0.25,
            delay: START_DELAY,
            times: [0, 0.03, 0.85, 1],
            ease: "linear",
          },
        }}
      />
    </>
  );
}
