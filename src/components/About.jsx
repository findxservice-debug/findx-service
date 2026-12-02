import { Compass, Target, User } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { profiles } from '../data/profiles';

export function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="section section-light">
      <div className="container">
        <div className="about-editorial">
          <div>
            <h2 className="section-title">{about.heading}</h2>
            <p className="about-lead">{about.description}</p>

            <div className="mission-vision-stack">
              <article className="mv-block">
                <div className="mv-label">
                  <Target size={15} aria-hidden="true" />
                  <span>{about.mission.label}</span>
                </div>
                <p className="mv-text">{about.mission.text}</p>
              </article>

              <article className="mv-block">
                <div className="mv-label">
                  <Compass size={15} aria-hidden="true" />
                  <span>{about.vision.label}</span>
                </div>
                <p className="mv-text">{about.vision.text}</p>
              </article>
            </div>
          </div>

          <aside className="about-team-box" aria-labelledby="team-heading">
            <h3 id="team-heading" className="about-team-heading">
              Our Team
            </h3>
            <p className="about-team-sub">
              Dedicated FindX coordinators personally handling your requests and advertiser calls.
            </p>

            <div className="team-list">
              {profiles.map((member) => (
                <div key={member.id} className="team-row">
                  <div className="avatar-frame">
                    {member.photoUrl ? (
                      <img src={member.photoUrl} alt={member.fullName} />
                    ) : (
                      <User size={22} aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="team-name">{member.fullName}</div>
                    <div className="team-role">{member.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
