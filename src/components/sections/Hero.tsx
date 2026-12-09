import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export function Hero({ ready: _ready }: { ready: boolean }) {
  return (
    <section id="accueil" className="hero-editorial">
      <div className="hero-topline">
        <span><i /> Collectif de jeunes talents — digital &amp; création</span>
        <span>Des talents. Des idées. Des solutions.</span>
      </div>
      <div className="hero-word" aria-label="AGORA — Collectif créatif et digital">
        <h1>AG<span className="hero-o">O<span>✳</span></span>RA<span className="hero-dot">.</span></h1>
      </div>
      <div className="hero-bottom">
        <div className="hero-manifesto">
          <p className="hero-kicker"><span>01 / 04</span> LE COLLECTIF CRÉATIF &amp; DIGITAL</p>
          <p className="hero-quote">« Des idées qui prennent forme, <em>des talents qui créent l'avenir.</em> »</p>
        </div>
        <div className="hero-intro">
          <p>AGORA réunit des profils complémentaires en développement web, graphisme, communication digitale et audiovisuel. Ensemble, nous transformons les idées en projets concrets, du premier croquis à la mise en ligne.</p>
          <div className="hero-actions">
            <a className="button-lime" href="#apropos">Découvrir notre collectif <ArrowUpRight size={17} /></a>
            <a className="button-line" href="#realisations">Explorer nos réalisations <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
      <div className="hero-foot"><span>Des talents · Des idées · Des solutions — le digital, ensemble.</span><a href="#apropos">Défiler <ArrowDownRight size={17} /></a></div>
    </section>
  );
}
