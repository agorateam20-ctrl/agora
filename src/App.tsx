import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Intro } from "./components/Intro";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { WhatsAppFloat } from "./components/layout/WhatsAppFloat";
import {
  AboutPage,
  ContactPage,
  DocumentsPage,
  EntitiesPage,
  EntityPage,
  ExpertisePage,
  HomePage,
  NotFoundPage,
  ProjectPage,
  ProjectsPage,
} from "./pages/Pages";
import { NAVIGATE_EVENT, LocationProvider } from "./lib/router";

function normalizePath(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}

function PageRouter({ pathname }: { pathname: string }) {
  if (pathname === "/") return <HomePage />;
  if (pathname === "/expertises") return <ExpertisePage />;
  if (pathname === "/entites") return <EntitiesPage />;
  if (pathname.startsWith("/entites/")) return <EntityPage slug={pathname.slice("/entites/".length)} />;
  if (pathname === "/realisations") return <ProjectsPage />;
  if (pathname.startsWith("/realisations/")) return <ProjectPage slug={pathname.slice("/realisations/".length)} />;
  if (pathname === "/a-propos") return <AboutPage />;
  if (pathname === "/documents") return <DocumentsPage />;
  if (pathname === "/contact") return <ContactPage />;
  return <NotFoundPage />;
}

const pageTitles: Record<string, string> = {
  "/": "AGORA — Collectif créatif & digital",
  "/expertises": "Expertises — AGORA",
  "/entites": "Nos entités — AGORA",
  "/realisations": "Réalisations — AGORA",
  "/a-propos": "À propos — AGORA",
  "/documents": "Documents — AGORA",
  "/contact": "Contact — AGORA",
};

export default function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
  const [introDone, setIntroDone] = useState(() => normalizePath(window.location.pathname) !== "/");
  const reduce = useReducedMotion();

  useEffect(() => {
    const update = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener("popstate", update);
    window.addEventListener(NAVIGATE_EVENT, update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener(NAVIGATE_EVENT, update);
    };
  }, []);

  useEffect(() => {
    const title = pathname.startsWith("/entites/")
      ? `${pathname.slice(pathname.lastIndexOf("/") + 1).replace(/-/g, " ")} — AGORA`
      : pathname.startsWith("/realisations/")
        ? `${pathname.slice(pathname.lastIndexOf("/") + 1).replace(/-/g, " ")} — AGORA`
        : pageTitles[pathname] ?? "AGORA — Collectif créatif & digital";
    document.title = title;
  }, [pathname]);

  const handleIntroFinish = useCallback(() => setIntroDone(true), []);

  return (
    <LocationProvider pathname={pathname}>
      <div className="app-shell">
        <a href="#contenu" className="skip-link">Aller au contenu principal</a>
        <AnimatePresence>{pathname === "/" && !introDone && <Intro onFinish={handleIntroFinish} />}</AnimatePresence>
        <Navbar />
        <main id="contenu" tabIndex={-1}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: -5 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
            >
              <PageRouter pathname={pathname} />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </LocationProvider>
  );
}
