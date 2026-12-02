import { MessageCircle, Phone, User, ExternalLink } from 'lucide-react';
import { profiles, profilesSectionMeta } from '../data/profiles';
import { buildPackageWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function ProfileSelection({ selectedPackage }) {
  const message = buildPackageWhatsAppMessage(selectedPackage);

  return (
    <section aria-labelledby="profile-selection-heading">
      <div className="profiles-section-header">
        <h2 id="profile-selection-heading" className="profiles-heading">
          {profilesSectionMeta.heading}
        </h2>
        <p className="section-subtitle" style={{ fontSize: '0.95rem' }}>
          {profilesSectionMeta.subheading}
        </p>
      </div>

      <div className="profiles-grid">
        {profiles.map((profile) => {
          const whatsappUrl = buildWhatsAppUrl(profile.whatsappNumber, message);

          return (
            <article key={profile.id} className="profile-card">
              <div className="profile-card-head">
                <div className="avatar-frame avatar-frame--lg">
                  {profile.photoUrl ? (
                    <img src={profile.photoUrl} alt={profile.fullName} />
                  ) : (
                    <User size={28} aria-hidden="true" />
                  )}
                </div>

                <div>
                  <span className="profile-slot-badge">{profile.slotLabel}</span>
                  <h3 className="profile-name">{profile.fullName}</h3>
                  <p className="profile-role">{profile.role}</p>
                </div>
              </div>

              <p className="profile-bio">{profile.bio}</p>

              <div className="profile-card-footer">
                <div className="profile-phone-badge">
                  <Phone size={15} aria-hidden="true" />
                  <span>{profile.whatsappNumber}</span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-white"
                  aria-label={`${profile.whatsappLabel} with ${profile.fullName} (${profile.whatsappNumber}) about ${selectedPackage.name}`}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{profile.whatsappLabel}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
