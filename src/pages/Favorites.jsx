import { useState, useEffect } from 'react';
import { getTeams, getMatches, getMatchesByTeam } from '../data/api';
import { toIST, formatDate } from '../data/utils';
import './Favorites.css';

const STORAGE_KEY = 'fifa2026_favorites';

function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}

function saveFavorites(favs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
}

export default function Favorites() {
  const [teams, setTeams] = useState({});
  const [matches, setMatches] = useState([]);
  const [favorites, setFavorites] = useState(getFavorites);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getTeams(), getMatches()]).then(([t, m]) => {
      setTeams(t);
      setMatches(m);
      setLoading(false);
    });
  }, []);

  const toggleFavorite = (teamName) => {
    setFavorites(prev => {
      const next = prev.includes(teamName)
        ? prev.filter(n => n !== teamName)
        : [...prev, teamName];
      saveFavorites(next);
      return next;
    });
  };

  const teamList = Object.entries(teams);
  const favoriteTeams = teamList.filter(([name]) => favorites.includes(name));

  return (
    <div className="favorites-page container" id="favorites-page">
      <div className="page-header">
        <h1 className="page-title">Favorites</h1>
        <p className="page-subtitle">Track your favorite teams and their matches</p>
      </div>

      {/* Select Teams */}
      <section className="favorites-section">
        <h2 className="section-title">Select Your Teams</h2>
        <div className="favorites-selector">
          {teamList.map(([name, team]) => (
            <button
              key={name}
              className={`fav-chip ${favorites.includes(name) ? 'fav-chip--active' : ''}`}
              onClick={() => toggleFavorite(name)}
              id={`fav-${team.code}`}
            >
              <span className="fav-chip__flag">{team.flag}</span>
              <span className="fav-chip__name">{name}</span>
              <span className="fav-chip__check">{favorites.includes(name) ? '✓' : '+'}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Favorite Teams & Matches */}
      {favoriteTeams.length > 0 && (
        <section className="favorites-section">
          <h2 className="section-title">Your Teams' Matches</h2>
          {favoriteTeams.map(([name, team]) => {
            const teamMatches = getMatchesByTeam(matches, name);
            return (
              <div key={name} className="fav-team-block glass-card" id={`fav-block-${team.code}`}>
                <div className="fav-team-block__header">
                  <span className="fav-team-block__flag">{team.flag}</span>
                  <h3 className="fav-team-block__name">{team.name}</h3>
                  <span className="badge badge-gold">Group {team.group}</span>
                </div>
                <div className="fav-team-block__matches">
                  {teamMatches.map(m => (
                    <div key={m.id} className="fav-match">
                      <span className="fav-match__teams">
                        {teams[m.homeTeam]?.flag} {m.homeTeam} vs {m.awayTeam} {teams[m.awayTeam]?.flag}
                      </span>
                      <span className="fav-match__time">
                        {formatDate(m.date)} · {toIST(m.date)} IST
                      </span>
                      <span className="fav-match__venue">📍 {m.city}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {favorites.length === 0 && !loading && (
        <div className="favorites-empty">
          <p className="favorites-empty__icon">⭐</p>
          <p>Select teams above to track their matches</p>
        </div>
      )}
    </div>
  );
}
