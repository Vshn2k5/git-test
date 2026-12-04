import { useState } from 'react';
import './Settings.css';

export default function Settings() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [timezone, setTimezone] = useState('IST');

  return (
    <div className="settings-page container" id="settings-page">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Customize your experience</p>
      </div>

      <div className="settings-grid">
        {/* Accessibility */}
        <div className="settings-group glass-card">
          <h3 className="settings-group__title">Accessibility</h3>

          <div className="setting-row" id="setting-reduced-motion">
            <div className="setting-row__info">
              <span className="setting-row__label">Reduced Motion</span>
              <span className="setting-row__desc">Disable animations and 3D effects</span>
            </div>
            <button
              className={`toggle ${reducedMotion ? 'toggle--on' : ''}`}
              onClick={() => setReducedMotion(!reducedMotion)}
              aria-label="Toggle reduced motion"
            >
              <span className="toggle__knob" />
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="settings-group glass-card">
          <h3 className="settings-group__title">Notifications</h3>

          <div className="setting-row" id="setting-notifications">
            <div className="setting-row__info">
              <span className="setting-row__label">Match Reminders</span>
              <span className="setting-row__desc">Get notified before matches start</span>
            </div>
            <button
              className={`toggle ${notifications ? 'toggle--on' : ''}`}
              onClick={() => setNotifications(!notifications)}
              aria-label="Toggle notifications"
            >
              <span className="toggle__knob" />
            </button>
          </div>
        </div>

        {/* Time Zone */}
        <div className="settings-group glass-card">
          <h3 className="settings-group__title">Time Display</h3>

          <div className="setting-row" id="setting-timezone">
            <div className="setting-row__info">
              <span className="setting-row__label">Time Zone</span>
              <span className="setting-row__desc">Display match times in your preferred timezone</span>
            </div>
            <select
              className="setting-select"
              value={timezone}
              onChange={e => setTimezone(e.target.value)}
            >
              <option value="IST">IST (India)</option>
              <option value="ET">ET (US Eastern)</option>
              <option value="CT">CT (US Central)</option>
              <option value="PT">PT (US Pacific)</option>
              <option value="GMT">GMT (London)</option>
              <option value="CET">CET (Europe)</option>
            </select>
          </div>
        </div>

        {/* About */}
        <div className="settings-group glass-card">
          <h3 className="settings-group__title">About</h3>
          <div className="about-info">
            <p className="about-info__name">FIFA World Cup 2026™ Fan Hub</p>
            <p className="about-info__version">Version 1.0.0</p>
            <p className="about-info__attr">
              Built with React, Vite, Three.js, GSAP
            </p>
            <p className="about-info__attr">
              All assets from free & open-source resources
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
