import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const { hero, process, brand } = siteConfig;

  const scrollToSection = (event, href) => {
    event.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src={hero.backgroundImage}
          alt=""
          className="hero-bg-image"
        />
        <div className="hero-bg-overlay" />
      </div>

      <div className="container hero-content-wrap">
        <div className="hero-inner">
          <h1 className="hero-heading">{hero.heading}</h1>

          <div className="hero-tagline-si" lang="si">
            {brand.taglineSinhala}
          </div>

          <p className="hero-description">{hero.description}</p>

          <div className="hero-actions">
            <a
              href={hero.primaryCta.href}
              className="btn btn-white"
              onClick={(e) => scrollToSection(e, hero.primaryCta.href)}
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="btn btn-outline-white"
              onClick={(e) => scrollToSection(e, hero.secondaryCta.href)}
            >
              <span>{hero.secondaryCta.label}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="process-bar" aria-label={process.heading}>
        <div className="container">
          <ol className="process-list">
            {process.steps.map((item) => (
              <li key={item.step} className="process-item">
                <div className="process-step-num">{item.step}</div>
                <h2 className="process-step-title">{item.title}</h2>
                <p className="process-step-desc">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
