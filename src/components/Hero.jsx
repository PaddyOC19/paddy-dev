import { profile } from '../data'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export default function Hero() {
  const proofPoints = [
    'Built PitchUp from scratch',
    'BT Group engineering background',
    'Backend systems, APIs, and product delivery',
  ]

  return (
    <section id="top" className="section px-6 pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-5xl">
        <div className="hero-shell">
          <div className="hero-orb hero-orb-rust" aria-hidden="true" />
          <div className="hero-orb hero-orb-blue" aria-hidden="true" />

          <div className="hero-grid">
            <div className="hero-copy">
              <div className="hero-badge-row">
                <p className="hero-availability">▸ {profile.availability}</p>
                <p className="hero-location">{profile.location}</p>
              </div>

              <div className="hero-mark" aria-hidden="true">
                <span>PO</span>
              </div>

              <h1 className="hero-heading">
                {profile.name}
                <span>{profile.role}</span>
              </h1>

              <p className="hero-tagline">{profile.tagline}</p>

              <div className="hero-actions">
                <a href="#projects" className="hero-button hero-button-primary">
                  View selected work
                </a>
                <a href={profile.resumeUrl} className="hero-button hero-button-secondary">
                  Download résumé
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="hero-social-link"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="hero-social-link"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="hero-social-link"
                >
                  <MailIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <aside className="hero-proof-panel">
              <p className="hero-proof-label">What makes me useful</p>
              <ul className="hero-proof-list">
                {proofPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="hero-proof-divider" />
              <p className="hero-proof-note">
                Best fit for founders and teams that need strong backend thinking, clear
                execution, and someone comfortable owning the hard parts of a product build.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}
