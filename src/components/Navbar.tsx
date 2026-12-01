import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { to: '/digital', label: 'Digital' },
  { to: '/physical', label: 'Physical' },
  { to: '/photo', label: 'Photo' },
  { to: '/about', label: 'About' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-link" aria-label="David W Block Home" onClick={() => setOpen(false)}>
            <img src={PROFILE.logoDarkBg} alt="BLOCKHEAD — David W Block" className="brand-logo" />
          </Link>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
            <a href={`mailto:${PROFILE.email}`} className="nav-cta">
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="nav-cta" onClick={() => setOpen(false)}>
            Email David
          </a>
        </nav>
      )}
    </>
  );
}
