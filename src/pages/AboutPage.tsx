import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function AboutPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="container">
      <section className="about-hero">
        <div className="avatar-frame">
          <img src={PROFILE.avatar} alt={PROFILE.name} />
          <div className="avatar-meta">
            <div className="avatar-meta-name">{PROFILE.name}</div>
            <div className="avatar-meta-loc">{PROFILE.location}</div>
          </div>
        </div>

        <div>
          <div className="section-kicker">About · {PROFILE.moniker}</div>
          <h1 className="page-title">{PROFILE.headline}</h1>
          <p className="detail-description" style={{ fontSize: '1.12rem', maxWidth: '64ch' }}>
            {PROFILE.summary}
          </p>
          <p className="detail-description" style={{ color: 'var(--text-muted)', maxWidth: '64ch' }}>
            Before pivoting deeply into real-time 3D, Unreal Engine, and museum-scale physical
            installations, David founded and photographed for <strong>88MilesWest</strong>,
            building an archive of over 26,000 live music, arena tour, UFC/MMA, NFL, comedy, and
            red-carpet editorial frames.
          </p>

          <div className="credits-bar" style={{ marginTop: '1.5rem' }}>
            <span className="credits-label">Exhibitions &amp; Collaborations</span>
            {PROFILE.marqueeCredits.map((credit) => (
              <span key={credit} className="credit-pill">
                {credit}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="section-kicker">Disciplines</div>
            <h2 className="section-title">What I Build &amp; Shoot</h2>
          </div>
        </div>
        <div className="capabilities-grid">
          {PROFILE.coreCapabilities.map((cap) => (
            <div key={cap.title} className="capability-card">
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="section-kicker">Toolkit</div>
            <h2 className="section-title">Software &amp; Skills</h2>
          </div>
        </div>
        <div className="skills-grid">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <h3 className="skill-group-title">{group.label}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="section-kicker">
              Photography Roster · 88MilesWest Archive (200+ Live Productions)
            </div>
            <h2 className="section-title">Selected Artists &amp; Events Covered</h2>
          </div>
          <span className="media-badge">{PROFILE.notableArtistsPhotographed.length}+ Listed · 26,000+ Frames</span>
        </div>
        <div className="roster-wall">
          {PROFILE.notableArtistsPhotographed.map((artist) => (
            <span key={artist} className="roster-item">
              {artist}
            </span>
          ))}
          <span className="roster-item roster-more">+ 100s More Live Acts</span>
        </div>
      </section>

      <section className="section-block" style={{ borderBottom: 0 }}>
        <div className="contact-panel">
          <div>
            <div className="section-kicker">Get In Touch</div>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Let&apos;s Build Something Memorable
            </h2>
            <p className="page-lead" style={{ fontSize: '0.98rem' }}>
              Open to full-time Creative Technologist / Environmental 3D roles, museum &amp; spatial
              installation partnerships, and select commissions.
            </p>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail size={16} /> Email David
            </a>
            <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : PROFILE.email}
            </button>
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {s.label} <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
