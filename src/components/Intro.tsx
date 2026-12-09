import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "../data/site";

const SESSION_FLAG = "agora-intro-played";

export function Intro({ onFinish }: { onFinish: (played: boolean) => void }) {
  const reduce = useReducedMotion();
  const finished = useRef(false);
  const finish = (played: boolean) => {
    if (finished.current) return;
    finished.current = true;
    try { sessionStorage.setItem(SESSION_FLAG, "1"); } catch { /* storage can be unavailable */ }
    onFinish(played);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SESSION_FLAG) === "1"; } catch { /* continue */ }
    if (reduce || seen) { finishRef.current(false); return; }
    const timer = window.setTimeout(() => finishRef.current(true), 1400);
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") finishRef.current(true); };
    window.addEventListener("keydown", key);
    return () => { window.clearTimeout(timer); window.removeEventListener("keydown", key); };
  }, [reduce]);

  if (reduce) return null;
  return <motion.div className="intro-screen" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
    <div className="intro-content">
      <motion.p className="intro-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>Collectif créatif &amp; digital</motion.p>
      <motion.p className="intro-word" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut" }}>AGORA<span>.</span></motion.p>
      <motion.p className="intro-signature" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.4 }}>{site.signature}</motion.p>
    </div>
    <button type="button" className="intro-skip" onClick={() => finishRef.current(true)}>Entrer <span aria-hidden="true">↗</span></button>
  </motion.div>;
}
