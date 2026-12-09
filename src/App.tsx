import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Intro } from "./components/Intro";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { WhatsAppFloat } from "./components/layout/WhatsAppFloat";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Expertise } from "./components/sections/Expertise";
import { Skills } from "./components/sections/Skills";
import { Projects } from "./components/sections/Projects";
import { Documents } from "./components/sections/Documents";
import { Stats } from "./components/sections/Stats";
import { Goals } from "./components/sections/Goals";
import { Contact } from "./components/sections/Contact";

export default function App() {
  /*
    Orchestration intro → contenu :
    - introDone     : retire l'overlay (AnimatePresence anime sa sortie)
    - contentReady  : déclenche la cascade d'entrée du Hero, en
      chevauchant légèrement la sortie de l'overlay pour éviter
      tout frame vide ni flash.
    Si l'intro n'a pas été jouée (reduced-motion ou déjà vue dans
    la session), le contenu est prêt immédiatement.
  */
  const [introDone, setIntroDone] = useState(false);
  const [contentReady, setContentReady] = useState(false);

  const handleIntroFinish = useCallback((played: boolean) => {
    setIntroDone(true);
    if (played) {
      /* L'overlay commence à s'estomper, puis le Hero enchaîne */
      window.setTimeout(() => setContentReady(true), 350);
    } else {
      setContentReady(true);
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-ink font-body text-slate-300">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Aller au contenu principal
      </a>

      <AnimatePresence>
        {!introDone && <Intro onFinish={handleIntroFinish} />}
      </AnimatePresence>

      <Navbar />

      <main id="contenu">
        <Hero ready={contentReady} />
        <About />
        <Expertise />
        <Skills />
        <Projects />
        <Documents />
        <Stats />
        <Goals />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
