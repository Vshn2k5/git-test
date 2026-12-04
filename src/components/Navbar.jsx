import { NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: '⚽' },
  { path: '/matches', label: 'Matches', icon: '📅' },
  { path: '/teams', label: 'Teams', icon: '🏆' },
  { path: '/groups', label: 'Groups', icon: '📊' },
  { path: '/stadiums', label: 'Stadiums', icon: '🏟️' },
  { path: '/favorites', label: 'Favorites', icon: '⭐' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="main-nav">
        <div className="navbar__inner">
          <NavLink to="/" className="navbar__logo" id="logo-link">
            <span className="navbar__logo-icon">⚽</span>
            <span className="navbar__logo-text">
              <span className="navbar__logo-fifa">FIFA</span>
              <span className="navbar__logo-year">2026</span>
            </span>
          </NavLink>

          <div className="navbar__links">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                id={`nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <NavLink to="/settings" className="navbar__settings" id="nav-settings">
            ⚙️
          </NavLink>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav" id="mobile-nav">
        {NAV_ITEMS.slice(0, 5).map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `mobile-nav__item ${isActive ? 'mobile-nav__item--active' : ''}`}
            id={`mobile-nav-${item.label.toLowerCase()}`}
          >
            <span className="mobile-nav__icon">{item.icon}</span>
            <span className="mobile-nav__label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
