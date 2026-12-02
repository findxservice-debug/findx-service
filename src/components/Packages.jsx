import { useEffect, useRef, useState } from 'react';
import { Check, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { packages, packageSectionMeta } from '../data/packages';
import { buildPackageDetailsPageUrl } from '../utils/whatsapp';

export function Packages() {
  const trackRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');

  const getSlides = () => {
    const track = trackRef.current;
    if (!track) return [];
    return Array.from(track.querySelectorAll('[data-package-slide]'));
  };

  const getNearestIndex = () => {
    const track = trackRef.current;
    const slides = getSlides();
    if (!track || slides.length === 0) return 0;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;

    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    return bestIdx;
  };

  const scrollToSlide = (targetIndex) => {
    const track = trackRef.current;
    const slides = getSlides();
    const clamped = Math.max(0, Math.min(targetIndex, slides.length - 1));
    const slide = slides[clamped];
    if (!track || !slide) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetLeft = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;

    setActiveIndex(clamped);
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    const pkg = packages[clamped];
    if (pkg) {
      setLiveStatus(`Showing ${clamped + 1} of ${packages.length}: ${pkg.name} (${pkg.priceDisplay})`);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let rafId = null;
    let settleTimer = null;

    const updateFromScroll = () => {
      rafId = null;
      const nearest = getNearestIndex();
      setActiveIndex(nearest);
    };

    const handleScroll = () => {
      if (rafId == null) {
        rafId = requestAnimationFrame(updateFromScroll);
      }

      if (!('onscrollend' in window)) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
          const settled = getNearestIndex();
          setActiveIndex(settled);
        }, 120);
      }
    };

    const handleScrollEnd = () => {
      const settled = getNearestIndex();
      setActiveIndex(settled);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if ('onscrollend' in window) {
      track.addEventListener('scrollend', handleScrollEnd, { passive: true });
    }

    return () => {
      track.removeEventListener('scroll', handleScroll);
      if ('onscrollend' in window) {
        track.removeEventListener('scrollend', handleScrollEnd);
      }
      if (rafId != null) cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, []);

  const handlePrevious = () => {
    const nextIdx = Math.max(0, activeIndex - 1);
    if (nextIdx === 0 && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    }
    scrollToSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = Math.min(packages.length - 1, activeIndex + 1);
    if (nextIdx === packages.length - 1 && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus();
    }
    scrollToSlide(nextIdx);
  };

  return (
    <section id="package" className="section section-dark">
      <div className="container">
        <div className="packages-header-row">
          <div>
            <h2 className="section-title">{packageSectionMeta.heading}</h2>
            <p className="section-subtitle">{packageSectionMeta.supportingText}</p>
          </div>

          <div className="starting-price-pill">{packageSectionMeta.startingPriceBadge}</div>
        </div>

        <div
          className="packages-carousel"
          aria-roledescription="carousel"
          aria-label="FindX packages"
        >
          <div className="packages-mobile-hint" aria-hidden="true">
            <span>Swipe left to explore packages</span>
            <span>
              0{activeIndex + 1} / 0{packages.length}
            </span>
          </div>

          <div
            ref={trackRef}
            className="packages-grid"
            role="group"
            aria-label="Package options"
          >
            {packages.map((pkg, idx) => {
              const detailsUrl = buildPackageDetailsPageUrl(pkg.id);

              return (
                <article
                  key={pkg.id}
                  data-package-slide
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${packages.length}: ${pkg.name}`}
                  className={`package-card ${pkg.highlighted ? 'package-card--highlighted' : ''}`}
                >
                  <div className="package-card-top">
                    <span className="package-code">PACKAGE {pkg.code}</span>
                    {pkg.highlighted && pkg.highlightLabel ? (
                      <span className="package-highlight-tag">{pkg.highlightLabel}</span>
                    ) : null}
                  </div>

                  <h3 className="package-name">{pkg.name}</h3>
                  <div className="package-subtitle">{pkg.subtitle}</div>

                  <div className="package-price-block">
                    <div className="package-price">{pkg.priceDisplay}</div>
                  </div>

                  <p className="package-desc">{pkg.shortDescription}</p>

                  <ul className="package-features">
                    {pkg.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="package-feature-item">
                        <Check
                          size={16}
                          className="package-feature-icon"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={detailsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn package-cta ${
                      pkg.highlighted ? 'btn-black' : 'btn-white'
                    }`}
                    aria-label={`Buy Now — ${pkg.name} (${pkg.priceDisplay}), opens in a new tab`}
                  >
                    <span>Buy Now</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          <p className="visually-hidden" role="status" aria-live="polite">
            {liveStatus}
          </p>

          <div className="packages-carousel-controls">
            <button
              ref={prevBtnRef}
              type="button"
              className="carousel-nav-btn"
              onClick={handlePrevious}
              disabled={activeIndex === 0}
              aria-label="Previous package"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <nav className="carousel-markers" aria-label="Choose a package">
              {packages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  className="carousel-marker-btn"
                  aria-label={`Go to ${pkg.name}`}
                  aria-current={activeIndex === idx ? 'true' : undefined}
                  onClick={() => scrollToSlide(idx)}
                />
              ))}
            </nav>

            <button
              ref={nextBtnRef}
              type="button"
              className="carousel-nav-btn"
              onClick={handleNext}
              disabled={activeIndex === packages.length - 1}
              aria-label="Next package"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
