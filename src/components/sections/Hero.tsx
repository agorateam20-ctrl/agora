import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site } from "../../data/site";
import { Link } from "../../lib/router";

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-grid" aria-hidden="true" />
      <div className="site-container home-hero-inner">
        <div className="home-meta">
          <span className="status-mark" aria-hidden="true" />
          <span>Collectif créatif &amp; digital</span>
          <span className="home-meta-line" aria-hidden="true" />
          <span>Bénin · ouvert sur le monde</span>
        </div>

        <div className="home-hero-layout">
          <div className="home-hero-copy">
            <p className="home-pretitle">Des talents. Des idées. Des solutions.</p>
            <h1 id="home-title">Le numérique<br /><em>se construit</em> ensemble<span>.</span></h1>
            <p className="home-hero-lede">
              AGORA rassemble des profils en développement, design, communication et audiovisuel pour faire passer les idées du concept au concret.
            </p>
            <div className="home-actions">
              <Link className="button-primary" href="/realisations">
                Découvrir nos réalisations <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button-secondary" href="/a-propos">Rencontrer le collectif</Link>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-orbit hero-orbit-outer" />
            <div className="hero-orbit hero-orbit-inner" />
            <span className="hero-orbit-node hero-orbit-node-one" />
            <span className="hero-orbit-node hero-orbit-node-two" />
            <img className="hero-mark" src="/logo.svg" alt="" />
            <span className="hero-visual-label">LE DIGITAL, ENSEMBLE</span>
            <span className="hero-visual-index">AGORA / 01—03</span>
          </div>
        </div>

        <div className="home-hero-footer">
          <span>{site.signature}</span>
          <a href="#collectif">Découvrir AGORA <ArrowDownRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
