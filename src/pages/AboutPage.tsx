import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Check, Copy, ExternalLink, GraduationCap, Mail, Printer } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { RosterSection } from '../components/RosterSection';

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
          <div className="section-kicker">
            {PROFILE.roleTitle} · {PROFILE.moniker}
          </div>
          <h1 className="page-title">{PROFILE.headline}</h1>
          <p className="detail-description" style={{ fontSize: '1.12rem', maxWidth: '66ch' }}>
            {PROFILE.aboutLead}
          </p>

          <div className="contact-actions" style={{ marginTop: '1.25rem' }}>
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail size={15} /> Get In Touch
            </a>
            <button
              type="button"
              className="btn-secondary print-hide"
              onClick={() => window.print()}
            >
              <Printer size={15} /> Print / Save PDF Resume
            </button>
          </div>

          <div className="credits-bar" style={{ marginTop: '1.75rem' }}>
            <span className="credits-label">Selected Credits</span>
            <ul className="inline-pill-list">
              {PROFILE.marqueeCredits.map((credit) => (
                <li key={credit} className="credit-pill">
                  {credit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="section-kicker">Disciplines &amp; Proof of Work</div>
            <h2 className="section-title">What I Build &amp; Shoot</h2>
          </div>
        </div>
        <div className="capabilities-grid">
          {PROFILE.coreCapabilities.map((cap) => (
            <div key={cap.title} className="capability-card">
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <Link to={cap.to} className="capability-link print-hide">
                {cap.linkLabel} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="section-block" id="resume">
        <div className="section-header">
          <div>
            <div className="section-kicker">33+ Years · Resume &amp; Production History</div>
            <h2 className="section-title">Experience</h2>
          </div>
          <button
            type="button"
            className="btn-secondary print-hide"
            onClick={() => window.print()}
          >
            <Printer size={15} /> Print / Save PDF
          </button>
        </div>

        <div className="timeline">
          {PROFILE.experience.map((item) => (
            <article key={`${item.organization}-${item.period}`} className="timeline-card">
              <div className="timeline-meta">
                <span className="timeline-period">{item.period}</span>
                <span className="timeline-location">{item.location}</span>
              </div>
              <div className="timeline-body">
                <div className="timeline-org">{item.organization}</div>
                <h3 className="timeline-role">{item.role}</h3>
                <ul className="timeline-bullets">
                  {item.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {item.proofLink && (
                  <Link to={item.proofLink.to} className="capability-link print-hide">
                    {item.proofLink.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="milestones-block">
          <div className="section-kicker" style={{ marginBottom: '1rem' }}>
            Selected Technical Milestones &amp; Earlier Career (1995 – 2019)
          </div>
          <div className="milestones-grid">
            {PROFILE.earlierMilestones.map((m) => (
              <div key={m.organization} className="milestone-card">
                <div className="milestone-top">
                  <span className="timeline-org" style={{ fontSize: '0.72rem' }}>
                    {m.organization}
                  </span>
                  <span className="timeline-location">{m.period}</span>
                </div>
                <h3 className="milestone-role">{m.role}</h3>
                <p className="milestone-summary">{m.summary}</p>
                {m.proofLink && (
                  <Link to={m.proofLink.to} className="capability-link print-hide">
                    {m.proofLink.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="edu-awards-grid">
          <div className="skill-group">
            <h3 className="skill-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <GraduationCap size={15} /> Education
            </h3>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.25rem' }}>
              {PROFILE.education.program}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              {PROFILE.education.school}
            </div>
          </div>

          <div className="skill-group">
            <h3 className="skill-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Award size={15} /> Honors &amp; Recognition
            </h3>
            <ul className="timeline-bullets" style={{ margin: 0 }}>
              {PROFILE.honors.map((honor) => (
                <li key={honor}>{honor}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-header">
          <div>
            <div className="section-kicker">Technical Arsenal</div>
            <h2 className="section-title">Software, Hardware &amp; AI Stack</h2>
          </div>
        </div>
        <div className="skills-grid">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <h3 className="skill-group-title">{group.label}</h3>
              <ul className="skill-tags">
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <RosterSection />

      <section className="section-block print-hide" style={{ borderBottom: 0 }}>
        <div className="contact-panel">
          <div>
            <div className="section-kicker">Get In Touch</div>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Let&apos;s Build Something Memorable
            </h2>
            <p className="page-lead" style={{ fontSize: '0.98rem' }}>
              Open to Senior Creative Technologist, AI Evaluation &amp; R&amp;D, 3D Technical Art,
              and museum / animatronic installation partnerships.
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
