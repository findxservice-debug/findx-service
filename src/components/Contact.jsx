import { MessageCircle, Phone, Mail, Share2, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { findxContactNumbers } from '../data/profiles';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Contact() {
  const { contact } = siteConfig;
  const primaryWhatsAppUrl = buildWhatsAppUrl(
    findxContactNumbers.numberA.display,
    contact.defaultWhatsAppMessage
  );
  const secondaryWhatsAppUrl = buildWhatsAppUrl(
    findxContactNumbers.numberB.display,
    contact.defaultWhatsAppMessage
  );

  return (
    <section id="contact" className="section section-dark">
      <div className="container">
        <div className="contact-panel">
          <div>
            <h2 className="section-title">{contact.heading}</h2>
            <p className="section-subtitle">{contact.supportingText}</p>

            <div className="contact-cta-group">
              <a
                href={primaryWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-white"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>

              <a href="#package" className="btn btn-outline-dark">
                <span>View Packages</span>
              </a>
            </div>
          </div>

          <div className="contact-details-grid">
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              aria-label={`WhatsApp ${findxContactNumbers.numberA.display}`}
            >
              <div className="contact-card-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-card-label">WhatsApp · Line 01</div>
                  <div className="contact-card-value">{findxContactNumbers.numberA.display}</div>
                </div>
              </div>
              <ExternalLink size={16} color="#A3A3A3" aria-hidden="true" />
            </a>

            <a
              href={secondaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
              aria-label={`WhatsApp ${findxContactNumbers.numberB.display}`}
            >
              <div className="contact-card-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="contact-card-label">WhatsApp · Line 02</div>
                  <div className="contact-card-value">{findxContactNumbers.numberB.display}</div>
                </div>
              </div>
              <ExternalLink size={16} color="#A3A3A3" aria-hidden="true" />
            </a>

            <a href={`mailto:${contact.email}`} className="contact-card">
              <div className="contact-card-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="contact-card-label">Email</div>
                  <div className="contact-card-value">{contact.email}</div>
                </div>
              </div>
              <ExternalLink size={16} color="#A3A3A3" aria-hidden="true" />
            </a>

            <div className="contact-card" style={{ display: 'block' }}>
              <div className="contact-card-left" style={{ marginBottom: '0.7rem' }}>
                <div className="contact-icon-box" aria-hidden="true">
                  <Share2 size={18} />
                </div>
                <div>
                  <div className="contact-card-label">Social Media</div>
                  <div className="contact-card-value">Follow FindX</div>
                </div>
              </div>

              <div className="social-row">
                {contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                  >
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
