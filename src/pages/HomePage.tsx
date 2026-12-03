import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { PHOTOS } from '../data/photos';

const DIGITAL_COUNT = PROJECTS.filter((p) => p.pillars.includes('digital')).length;
const PHYSICAL_COUNT = PROJECTS.filter((p) => p.pillars.includes('physical')).length;

const PILLARS = [
  {
    key: 'digital',
    title: 'DIGITAL',
    to: '/digital',
    image: '/media/banners/digital.png',
    count: `${DIGITAL_COUNT} Projects`,
    description:
      'Unreal Engine environments, interactive apps, VR sequences, hard-surface CAD, ZBrush sculpting, and real-time world-building.',
    cta: 'Explore Digital',
  },
  {
    key: 'physical',
    title: 'PHYSICAL',
    to: '/physical',
    image: '/media/banners/physical.png',
    count: `${PHYSICAL_COUNT} Installations & Builds`,
    description:
      'Monumental Mercer Labs sculptures, custom AI-driven animatronic robotics (DarlinX), sculptural media installations, and pioneering Google Cardboard VR.',
    cta: 'Explore Physical',
  },
  {
    key: 'photo',
    title: 'PHOTO',
    to: '/photo',
    image: '/media/banners/photo.png',
    count: `${PHOTOS.length} Curated Frames`,
    description:
      'Live arena & club concerts, UFC/MMA & NFL sports action, burlesque/stage performance, and editorial press from the 88MilesWest archive.',
    cta: 'Explore Photography',
  },
];

const FEATURED_HIGHLIGHTS = [
  {
    to: '/project/mercer-labs-physical',
    tag: 'Physical · Mercer Labs NYC',
    title: 'Mercer Labs Monumental Sculpture',
    image: '/media/projects/mercer-labs-physical/01.jpg',
  },
  {
    to: '/project/megamoon',
    tag: 'Digital · Roy Nachum',
    title: 'Megamoon Unreal Sequences',
    image: '/media/projects/megamoon/01.jpg',
  },
  {
    to: '/project/san-antonio-waterworks',
    tag: 'Digital · IMG Studio',
    title: 'San Antonio Waterworks',
    image: '/media/projects/san-antonio-waterworks/01.webp',
  },
  {
    to: '/photo?category=Live+Music',
    tag: 'Photo · Live Music',
    title: 'Willie Nelson · Arena Spotlight',
    image: '/media/photo/photo-28-Y4i8xjbn8YG8Ro74DKTlzOcJFq0.jpg',
  },
  {
    to: '/photo?category=Live+Music',
    tag: 'Photo · Live Music',
    title: 'Stone Temple Pilots · Chester Bennington',
    image: '/media/photo/photo-44-ByqXkVANFQhCLB0VenMJ37O41Ro.jpg',
  },
  {
    to: '/photo?category=Stage+%26+Performance',
    tag: 'Photo · Stage & Performance',
    title: 'Dita Von Teese · Martini Glass',
    image: '/media/photo/photo-34-abM6UNoLQlXiHM8wUihdmLXKJhk.png',
  },
];

export function HomePage() {
  return (
    <>
      <section className="home-intro">
        <div className="container">
          <div className="intro-eyebrow">
            <span className="intro-dot" />
            <span>{PROFILE.tagline}</span>
          </div>

          <div className="intro-grid">
            <h1 className="intro-title">
              Worlds Built in Pixels,
              <br />
              Plaster &amp; Spotlight.
            </h1>
            <p className="intro-copy">{PROFILE.summary}</p>
          </div>

          <div className="credits-bar">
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

      <section className="pillars-wrapper" aria-label="Portfolio Pillars">
        <div className="container">
          <div className="pillars-section">
            {PILLARS.map((pillar) => (
              <Link key={pillar.key} to={pillar.to} className="pillar-banner">
                <img src={pillar.image} alt={pillar.title} className="pillar-banner-img" />
                <div className="pillar-banner-scrim" />

                <div className="pillar-banner-top">
                  <h2 className="pillar-banner-title">{pillar.title}</h2>
                  <span className="pillar-banner-count">{pillar.count}</span>
                </div>

                <div className="pillar-banner-bottom">
                  <p className="pillar-banner-desc">{pillar.description}</p>
                  <span className="pillar-banner-cta">
                    {pillar.cta} <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-kicker">Cross-Disciplinary Reel</div>
              <h2 className="section-title">Featured Highlights</h2>
            </div>
            <Link to="/about" className="btn-secondary">
              About &amp; Full Credits <ArrowRight size={15} />
            </Link>
          </div>

          <div className="highlights-grid">
            {FEATURED_HIGHLIGHTS.map((item) => (
              <Link key={item.title} to={item.to} className="highlight-tile">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="highlight-tile-overlay">
                  <div className="highlight-tile-tag">{item.tag}</div>
                  <h3 className="highlight-tile-title">{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
