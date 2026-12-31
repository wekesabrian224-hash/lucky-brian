import type { ProfileData, SocialLink } from '../types/portfolio';
import { ArrowUpRightIcon, DownloadIcon, GithubIcon, LinkedinIcon, XSocialIcon } from './Icons';

interface HeroSectionProps {
  profile: ProfileData;
}

function renderSocialIcon(platform: SocialLink['platform']) {
  switch (platform) {
    case 'github':
      return <GithubIcon />;
    case 'linkedin':
      return <LinkedinIcon />;
    case 'x':
      return <XSocialIcon />;
    default:
      return <ArrowUpRightIcon />;
  }
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="about" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m {profile.name} —{' '}
            <span className="hero-accent">{profile.role}</span>
          </h1>

          <p className="hero-bio">
            <strong>{profile.headline}</strong> {profile.bio}
          </p>
          <p className="hero-bio-secondary">{profile.secondaryBio}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              See My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>
            {profile.resumeUrl.endsWith('.pdf') ? (
              <a href={profile.resumeUrl} download className="btn btn-secondary">
                <DownloadIcon />
                <span>Download CV</span>
              </a>
            ) : profile.resumeUrl.endsWith('.html') ? (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <DownloadIcon />
                <span>View / Save CV</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.print()}
              >
                <DownloadIcon />
                <span>Save CV / Print</span>
              </button>
            )}
          </div>

          <div className="hero-socials" aria-label="Social profiles">
            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                {renderSocialIcon(social.platform)}
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>

        <aside className="hero-panel" aria-label="Profile overview">
          <div className="panel-body">
            {profile.avatarUrl && (
              <div className="hero-portrait-frame">
                <img
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt ?? `${profile.name} portrait`}
                  className="hero-portrait"
                  loading="eager"
                  decoding="async"
                />
                <div className="hero-portrait-overlay">
                  {profile.avatarBadge && (
                    <span className="portrait-badge">
                      <span className="portrait-badge-dot" aria-hidden="true" />
                      <span>{profile.avatarBadge}</span>
                    </span>
                  )}
                  <span className="portrait-caption">{profile.handle}</span>
                </div>
              </div>
            )}

            <dl className="snapshot-list">
              {profile.snapshot.map((item) => (
                <div key={item.label} className="snapshot-row">
                  <dt className="snapshot-label">{item.label}</dt>
                  <dd className="snapshot-value">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="stats-grid">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
