import { siteConfig } from '../data/siteConfig';
import { findxContactNumbers } from '../data/profiles';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { FindXLogo } from './FindXLogo';

export function Footer({ isSubpage = false }) {
  const { brand, navigation, contact } = siteConfig;

  const getHref = (href) => (isSubpage ? `./${href}` : href);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <FindXLogo size="md" />
            <p className="footer-desc">{brand.shortDescription}</p>
            <div className="footer-tagline" lang="si">
              {brand.taglineSinhala}
            </div>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={getHref(item.href)} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <ul className="footer-links">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    findxContactNumbers.numberA.display,
                    contact.defaultWhatsAppMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  WhatsApp: {findxContactNumbers.numberA.display}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    findxContactNumbers.numberB.display,
                    contact.defaultWhatsAppMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                >
                  WhatsApp: {findxContactNumbers.numberB.display}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="footer-link">
                  {contact.email}
                </a>
              </li>
              <li>
                <span className="footer-link">
                  {brand.country} ({brand.currency})
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Social</h3>
            <ul className="footer-links">
              {contact.socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {brand.copyrightYear} {brand.name}. All rights reserved.
          </span>
          <span>Serving customers across {brand.country}</span>
        </div>
      </div>
    </footer>
  );
}
