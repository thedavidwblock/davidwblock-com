import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <Link to="/" aria-label="Home">
            <img src={PROFILE.logoDarkBg} alt="BLOCKHEAD" className="footer-logo" />
          </Link>
          <span className="footer-copy">
            © {year} {PROFILE.name} · DavidWBlock.com
          </span>
        </div>

        <div className="footer-links">
          <a href={`mailto:${PROFILE.email}`} className="footer-link">
            {PROFILE.email}
          </a>
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
