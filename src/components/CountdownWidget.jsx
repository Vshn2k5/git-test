import { useState, useEffect } from 'react';
import { getCountdown, TOURNAMENT_START } from '../data/utils';
import './CountdownWidget.css';

export default function CountdownWidget({ targetDate = TOURNAMENT_START, label = 'Tournament Begins' }) {
  const [countdown, setCountdown] = useState(getCountdown(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getCountdown(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { value: countdown.days, label: 'Days' },
    { value: countdown.hours, label: 'Hours' },
    { value: countdown.minutes, label: 'Min' },
    { value: countdown.seconds, label: 'Sec' },
  ];

  if (countdown.expired) {
    return (
      <div className="countdown" id="countdown-widget">
        <div className="countdown__live badge badge-live">🔴 LIVE NOW</div>
      </div>
    );
  }

  return (
    <div className="countdown" id="countdown-widget">
      <p className="countdown__label">{label}</p>
      <div className="countdown__grid">
        {units.map(u => (
          <div key={u.label} className="countdown__unit">
            <span className="countdown__value number">{String(u.value).padStart(2, '0')}</span>
            <span className="countdown__unit-label">{u.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
