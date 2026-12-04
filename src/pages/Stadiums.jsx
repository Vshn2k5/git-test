import { useState, useEffect } from 'react';
import { getStadiums } from '../data/api';
import { formatNumber } from '../data/utils';
import './Stadiums.css';

export default function Stadiums() {
  const [stadiums, setStadiums] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStadiums().then(s => {
      setStadiums(s);
      setLoading(false);
    });
  }, []);

  return (
    <div className="stadiums-page container" id="stadiums-page">
      <div className="page-header">
        <h1 className="page-title">Stadium Explorer</h1>
        <p className="page-subtitle">16 world-class venues across USA, Mexico & Canada</p>
      </div>

      {loading ? (
        <div className="stadiums-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card glass-card" style={{ height: 240 }} />
          ))}
        </div>
      ) : (
        <div className="stadiums-grid">
          {stadiums.map(stadium => (
            <div key={stadium.id} className="stadium-card glass-card" id={`stadium-${stadium.id}`}>
              <div className="stadium-card__visual">
                <div className="stadium-card__icon">🏟️</div>
                <div className="stadium-card__country-flag">
                  {stadium.country === 'USA' ? '🇺🇸' : stadium.country === 'Mexico' ? '🇲🇽' : '🇨🇦'}
                </div>
              </div>
              <div className="stadium-card__info">
                <h3 className="stadium-card__name">{stadium.name}</h3>
                <p className="stadium-card__city">📍 {stadium.city}, {stadium.country}</p>
                <div className="stadium-card__capacity">
                  <span className="stadium-card__capacity-label">Capacity</span>
                  <span className="stadium-card__capacity-value number">
                    {formatNumber(stadium.capacity)}
                  </span>
                </div>
                <div className="stadium-card__capacity-bar">
                  <div
                    className="stadium-card__capacity-fill"
                    style={{ width: `${(stadium.capacity / 90000) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
