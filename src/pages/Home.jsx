import { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { Packages } from '../components/Packages';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export function Home() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    document.title = 'FindX | Personal Search Concierge — Sri Lanka';

    const sectionIds = siteConfig.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Packages />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
