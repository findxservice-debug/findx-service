import { Check, MessageSquareText } from 'lucide-react';
import { buildPackageWhatsAppMessage } from '../utils/whatsapp';

export function PackageDetails({ selectedPackage }) {
  const previewMessage = buildPackageWhatsAppMessage(selectedPackage);

  return (
    <section className="details-summary-card" aria-labelledby="selected-package-heading">
      <div className="details-code">Selected Package · {selectedPackage.code}</div>

      <h1 id="selected-package-heading" className="section-title" style={{ marginBottom: '0.35rem' }}>
        {selectedPackage.name}
      </h1>

      <div style={{ fontSize: '0.88rem', color: 'var(--text-muted-on-light)' }}>
        {selectedPackage.subtitle}
      </div>

      <div className="details-package-price">{selectedPackage.priceDisplay}</div>

      <p className="package-desc" style={{ marginBottom: '1.35rem' }}>
        {selectedPackage.shortDescription}
      </p>

      <div
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--text-muted-on-light)',
          marginBottom: '0.85rem',
        }}
      >
        Included Features
      </div>

      <ul className="package-features" style={{ marginBottom: '1.25rem' }}>
        {selectedPackage.features.map((feature, idx) => (
          <li key={idx} className="package-feature-item">
            <Check size={16} className="package-feature-icon" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div
        style={{
          fontSize: '0.84rem',
          color: 'var(--text-muted-on-light)',
          paddingTop: '0.9rem',
          borderTop: '1px solid var(--white-border-strong)',
        }}
      >
        <strong style={{ color: 'var(--black)' }}>Best For:</strong> {selectedPackage.idealFor}
      </div>

      <div className="message-preview-box">
        <div className="message-preview-label">
          <MessageSquareText
            size={13}
            style={{ display: 'inline', marginRight: '6px' }}
            aria-hidden="true"
          />
          WhatsApp Message Ready to Send
        </div>
        <p className="message-preview-text">&ldquo;{previewMessage}&rdquo;</p>
      </div>
    </section>
  );
}
