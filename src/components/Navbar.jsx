import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { FindXLogo } from './FindXLogo';

export function Navbar({ activeSection }) {
  const [isStuck, setIsStuck] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsStuck(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsMenuOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setIsMenuOpen(false);
  };

  const handleLinkClick = (event, href) => {
    if (href.startsWith('#')) {
      event.preventDefault();
      closeDrawer();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className={`site-header ${isStuck ? 'is-stuck' : ''}`}>
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-link"
          aria-label="FindX Home"
          onClick={(e) => handleLinkClick(e, '#home')}
        >
          <FindXLogo size="md" />
        </a>

        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-list">
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={openDrawer}
          >
            <Menu size={20} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </nav>
      </div>

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        onClose={() => setIsMenuOpen(false)}
        onClick={(event) => {
          if (event.target === drawerRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-header">
            <FindXLogo size="sm" />
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="Close menu"
              onClick={closeDrawer}
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <ul className="mobile-drawer-list">
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, item.href)}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer-footer">
            <div lang="si" style={{ color: 'var(--white)', fontWeight: 700, marginBottom: '0.35rem' }}>
              {siteConfig.brand.taglineSinhala}
            </div>
            <div>{siteConfig.brand.country} · {siteConfig.brand.currency}</div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
