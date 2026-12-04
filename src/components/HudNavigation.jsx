import { NavLink } from 'react-router-dom';
import { Globe, Calendar, Users, Trophy, BarChart2, MessageSquare, ShieldAlert } from 'lucide-react';
import './HudNavigation.css';

export default function HudNavigation() {
  const navItems = [
    { path: '/', label: 'World Hub', icon: Globe },
    { path: '/matches', label: 'Matches', icon: Calendar },
    { path: '/teams', label: 'Teams', icon: Users },
    { path: '/bracket', label: 'Bracket', icon: Trophy },
    { path: '/analytics', label: 'Analytics', icon: BarChart2 },
    { path: '/predictions', label: 'Predictions', icon: ShieldAlert },
    { path: '/assistant', label: 'AI Assistant', icon: MessageSquare },
  ];

  return (
    <nav className="hud-nav glass-panel">
      <div className="hud-nav__header">
        <div className="hud-nav__logo-container">
          <div className="hud-nav__logo-glow"></div>
          <span className="hud-nav__logo-text text-gradient">FWC26</span>
        </div>
        <div className="hud-nav__status">
          <span className="status-dot"></span>
          <span className="status-text">SYSTEM ONLINE</span>
        </div>
      </div>

      <div className="hud-nav__links">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `hud-nav__item ${isActive ? 'active' : ''}`}
            >
              <div className="hud-nav__icon-wrapper">
                <Icon size={20} />
              </div>
              <span className="hud-nav__label">{item.label}</span>
              <div className="hud-nav__active-indicator"></div>
            </NavLink>
          );
        })}
      </div>

      <div className="hud-nav__footer">
        <div className="hud-nav__user-card">
          <div className="user-avatar">
            <span className="user-initial">F</span>
          </div>
          <div className="user-info">
            <span className="user-id">ID: 8492-WC</span>
            <span className="user-level">Lvl 4 Analyst</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
