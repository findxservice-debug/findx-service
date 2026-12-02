import { useEffect, useRef, useState } from 'react';
import { ClipboardList, CheckCircle2, Clock3 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

function useCountUp(targetValue, isVisible) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) return undefined;

    let frameId;
    const durationMs = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * targetValue));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [targetValue, isVisible, prefersReducedMotion]);

  if (!isVisible) return 0;
  return prefersReducedMotion ? targetValue : displayValue;
}

export function Projects() {
  const { ordersStats } = siteConfig;
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  const completedOrders = ordersStats.completed;
  const pendingOrders = ordersStats.pending;
  const totalOrders = completedOrders + pendingOrders;

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const animatedTotal = useCountUp(totalOrders, hasEntered);
  const animatedCompleted = useCountUp(completedOrders, hasEntered);
  const animatedPending = useCountUp(pendingOrders, hasEntered);

  return (
    <section id="projects" ref={sectionRef} className="section section-light">
      <div className="container">
        <div className="projects-layout">
          <div>
            <h2 className="section-title">{ordersStats.heading}</h2>
            <p className="section-subtitle">{ordersStats.description}</p>
          </div>

          <div className="stats-grid" aria-label="Customer order statistics">
            <article className="stat-card stat-card--primary">
              <div className="stat-icon" aria-hidden="true">
                <ClipboardList size={22} />
              </div>
              <div className="stat-label">Total Orders</div>
              <div className="stat-value">
                {animatedTotal}
                {ordersStats.showPlusOnTotal ? '+' : ''}
              </div>
              <div className="stat-note">Customer searches</div>
            </article>

            <article className="stat-card">
              <div className="stat-icon" aria-hidden="true">
                <CheckCircle2 size={22} />
              </div>
              <div className="stat-label">Completed</div>
              <div className="stat-value">{animatedCompleted}</div>
              <div className="stat-note">Options delivered</div>
            </article>

            <article className="stat-card">
              <div className="stat-icon" aria-hidden="true">
                <Clock3 size={22} />
              </div>
              <div className="stat-label">Pending</div>
              <div className="stat-value">{animatedPending}</div>
              <div className="stat-note">In progress</div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
