import { useState, useEffect } from 'react';
import MatchCard from '../components/MatchCard';
import { getMatches, getTeams } from '../data/api';
import './Matches.css';

const FILTERS = ['All', 'Group A', 'Group B', 'Group C', 'Group D', 'Group E', 'Group F'];

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [teams, setTeams] = useState({});
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMatches(), getTeams()]).then(([m, t]) => {
      setMatches(m);
      setTeams(t);
      setLoading(false);
    });
  }, []);

  const filtered = filter === 'All'
    ? matches
    : matches.filter(m => `Group ${m.group}` === filter);

  return (
    <div className="matches-page container" id="matches-page">
      <div className="page-header">
        <h1 className="page-title">Match Center</h1>
        <p className="page-subtitle">All 104 matches of the FIFA World Cup 2026</p>
      </div>

      {/* Filters */}
      <div className="matches-filters" id="match-filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter(f)}
            id={`filter-${f.toLowerCase().replace(/\s/g, '-')}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Matches Grid */}
      {loading ? (
        <div className="matches-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card glass-card" />
          ))}
        </div>
      ) : (
        <div className="matches-grid">
          {filtered.map(match => (
            <MatchCard key={match.id} match={match} teams={teams} />
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="matches-empty">
          <p>No matches found for this filter.</p>
        </div>
      )}
    </div>
  );
}
