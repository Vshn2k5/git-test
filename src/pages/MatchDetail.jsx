import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getMatches, getTeams } from '../data/api';
import { toIST, formatDate, predictMatch } from '../data/utils';
import './MatchDetail.css';

export default function MatchDetail() {
  const { id } = useParams();
  const [match, setMatch] = useState(null);
  const [teams, setTeams] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMatches(), getTeams()]).then(([matches, t]) => {
      const found = matches.find(m => m.id === parseInt(id));
      setMatch(found);
      setTeams(t);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <div className="match-detail-page container"><div className="match-detail__loading">Loading...</div></div>;
  }

  if (!match) {
    return (
      <div className="match-detail-page container">
        <div className="match-detail__not-found">
          <h2>Match not found</h2>
          <Link to="/matches" className="btn btn-primary">Back to Matches</Link>
        </div>
      </div>
    );
  }

  const home = teams[match.homeTeam] || {};
  const away = teams[match.awayTeam] || {};
  const prediction = predictMatch(match.homeTeam, match.awayTeam, teams);

  const stats = [
    { label: 'Possession', home: '54%', away: '46%' },
    { label: 'Shots', home: '12', away: '8' },
    { label: 'Shots on Target', home: '5', away: '3' },
    { label: 'Corners', home: '6', away: '4' },
    { label: 'Fouls', home: '11', away: '14' },
    { label: 'Yellow Cards', home: '1', away: '2' },
  ];

  return (
    <div className="match-detail-page" id="match-detail-page">
      <div className="match-detail__hero">
        <div className="match-detail__hero-bg" />
        <div className="match-detail__hero-content container">
          <Link to="/matches" className="match-detail__back btn btn-ghost" id="back-to-matches">
            ← Back to Matches
          </Link>

          <div className="match-detail__badge">
            <span className="badge badge-gold">Group {match.group} · {match.stage === 'group' ? 'Group Stage' : 'Knockout'}</span>
          </div>

          <div className="match-detail__matchup">
            <div className="match-detail__team">
              <span className="match-detail__flag">{home.flag || '🏳️'}</span>
              <span className="match-detail__team-name">{match.homeTeam}</span>
              <span className="match-detail__ranking">#{home.fifaRanking || '—'}</span>
            </div>

            <div className="match-detail__center">
              <span className="match-detail__vs">VS</span>
              <div className="match-detail__info">
                <span className="match-detail__date">{formatDate(match.date)}</span>
                <span className="match-detail__time">{toIST(match.date)} IST</span>
              </div>
            </div>

            <div className="match-detail__team">
              <span className="match-detail__flag">{away.flag || '🏳️'}</span>
              <span className="match-detail__team-name">{match.awayTeam}</span>
              <span className="match-detail__ranking">#{away.fifaRanking || '—'}</span>
            </div>
          </div>

          <div className="match-detail__venue">
            <span>🏟️ {match.stadium}</span>
            <span>📍 {match.city}</span>
          </div>
        </div>
      </div>

      <div className="container">
        {/* AI Prediction */}
        <section className="match-detail__section glass-card" id="prediction-section">
          <h3 className="section-title">AI Prediction</h3>
          <div className="prediction-block">
            <div className="prediction-block__team">
              <span className="prediction-block__flag">{home.flag}</span>
              <span className="prediction-block__pct number">{prediction.home}%</span>
            </div>
            <div className="prediction-block__draw">
              <span className="prediction-block__label">Draw</span>
              <span className="prediction-block__pct number">{prediction.draw}%</span>
            </div>
            <div className="prediction-block__team">
              <span className="prediction-block__flag">{away.flag}</span>
              <span className="prediction-block__pct number">{prediction.away}%</span>
            </div>
          </div>
          <div className="prediction-bar">
            <div className="prediction-bar__fill prediction-bar__fill--home" style={{ width: `${prediction.home}%` }} />
            <div className="prediction-bar__fill prediction-bar__fill--draw" style={{ width: `${prediction.draw}%` }} />
            <div className="prediction-bar__fill prediction-bar__fill--away" style={{ width: `${prediction.away}%` }} />
          </div>
        </section>

        {/* Match Stats */}
        <section className="match-detail__section glass-card" id="stats-section">
          <h3 className="section-title">Match Statistics (Preview)</h3>
          <div className="stats-grid">
            {stats.map(stat => (
              <div key={stat.label} className="stat-row">
                <span className="stat-row__value number">{stat.home}</span>
                <span className="stat-row__label">{stat.label}</span>
                <span className="stat-row__value number">{stat.away}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
