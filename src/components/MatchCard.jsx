import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toIST, formatDate, predictMatch } from '../data/utils';
import './MatchCard.css';

export default function MatchCard({ match, teams, compact = false }) {
  const cardRef = useRef(null);
  const homeTeam = teams?.[match.homeTeam];
  const awayTeam = teams?.[match.awayTeam];
  const prediction = teams ? predictMatch(match.homeTeam, match.awayTeam, teams) : null;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      el.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) translateY(-2px)`;
    };

    const handleMouseLeave = () => {
      el.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <Link to={`/matches/${match.id}`} className="match-card-link" id={`match-card-${match.id}`}>
      <div ref={cardRef} className={`match-card glass-card ${compact ? 'match-card--compact' : ''}`}>
        {/* Group badge */}
        <div className="match-card__header">
          <span className="badge badge-gold">Group {match.group}</span>
          <span className="match-card__stage">{match.stage === 'group' ? 'Group Stage' : 'Knockout'}</span>
        </div>

        {/* Teams */}
        <div className="match-card__teams">
          <div className="match-card__team">
            <span className="match-card__flag">{homeTeam?.flag || '🏳️'}</span>
            <span className="match-card__team-name">{match.homeTeam}</span>
            {prediction && <span className="match-card__prob number">{prediction.home}%</span>}
          </div>

          <div className="match-card__vs">
            {match.status === 'upcoming' ? (
              <span className="match-card__vs-text">VS</span>
            ) : (
              <span className="match-card__score number">
                {match.homeScore} – {match.awayScore}
              </span>
            )}
          </div>

          <div className="match-card__team">
            <span className="match-card__flag">{awayTeam?.flag || '🏳️'}</span>
            <span className="match-card__team-name">{match.awayTeam}</span>
            {prediction && <span className="match-card__prob number">{prediction.away}%</span>}
          </div>
        </div>

        {/* Info */}
        <div className="match-card__footer">
          <div className="match-card__time">
            <span className="match-card__date">{formatDate(match.date)}</span>
            <span className="match-card__ist">{toIST(match.date)} IST</span>
          </div>
          <div className="match-card__venue">
            📍 {match.city}
          </div>
        </div>

        {/* Prediction bar */}
        {prediction && !compact && (
          <div className="match-card__prediction">
            <div
              className="match-card__prediction-bar match-card__prediction-bar--home"
              style={{ width: `${prediction.home}%` }}
            />
            <div
              className="match-card__prediction-bar match-card__prediction-bar--draw"
              style={{ width: `${prediction.draw}%` }}
            />
            <div
              className="match-card__prediction-bar match-card__prediction-bar--away"
              style={{ width: `${prediction.away}%` }}
            />
          </div>
        )}
      </div>
    </Link>
  );
}
