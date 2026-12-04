import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getTeams, getMatchesByTeam, getMatches } from '../data/api';
import './Teams.css';

export default function Teams() {
  const [teams, setTeams] = useState({});
  const [matches, setMatches] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getTeams(), getMatches()]).then(([t, m]) => {
      setTeams(t);
      setMatches(m);
      setLoading(false);
      
      // Auto-select first team
      const teamList = Object.keys(t);
      if (teamList.length > 0) {
        setSelectedTeam(t[teamList[0]]);
      }
    });
  }, []);

  if (loading) return <div className="loading-hud">INITIALIZING COMMAND CENTER...</div>;

  const teamMatches = selectedTeam ? getMatchesByTeam(matches, selectedTeam.name) : [];
  
  // Generate radar data based on ranking (mock stats for visualization)
  const getRadarData = (team) => {
    if (!team) return [];
    // Lower ranking = better stats
    const rankFactor = Math.max(40, 100 - (team.fifaRanking * 0.8));
    
    // Slight randomization based on team name length for variation
    const var1 = (team.name.length * 3) % 15;
    const var2 = (team.code.length * 5) % 15;
    
    return [
      { subject: 'ATTACK', A: Math.min(99, rankFactor + var1), fullMark: 100 },
      { subject: 'DEFENSE', A: Math.min(99, rankFactor + var2), fullMark: 100 },
      { subject: 'SPEED', A: Math.min(99, rankFactor + 5), fullMark: 100 },
      { subject: 'TACTICS', A: Math.min(99, rankFactor + var1 - var2), fullMark: 100 },
      { subject: 'STAMINA', A: Math.min(99, rankFactor + 8), fullMark: 100 },
      { subject: 'FORM', A: Math.min(99, rankFactor + (team.titles * 5)), fullMark: 100 },
    ];
  };

  const radarData = getRadarData(selectedTeam);

  return (
    <div className="teams-command-center">
      <div className="tcc-sidebar glass-panel">
        <div className="tcc-sidebar__header">
          <h2>NATION DATABASE</h2>
          <div className="scanline-thin"></div>
        </div>
        
        <div className="tcc-team-list">
          {Object.values(teams).map(team => (
            <button 
              key={team.name}
              className={`tcc-list-item ${selectedTeam?.name === team.name ? 'active' : ''}`}
              onClick={() => setSelectedTeam(team)}
            >
              <span className="tcc-list-flag">{team.flag}</span>
              <span className="tcc-list-name">{team.name}</span>
              <span className="tcc-list-rank">#{team.fifaRanking}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="tcc-main">
        <AnimatePresence mode="wait">
          {selectedTeam && (
            <motion.div 
              key={selectedTeam.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="tcc-dashboard"
            >
              <div className="tcc-hero glass-panel">
                <div className="tcc-hero__visual">
                  <div className="tcc-hero__flag">{selectedTeam.flag}</div>
                  <div className="tcc-hero__glow" style={{ background: selectedTeam.color }}></div>
                </div>
                
                <div className="tcc-hero__info">
                  <h1 className="tcc-team-name">{selectedTeam.name}</h1>
                  <div className="tcc-team-meta">
                    <span className="meta-badge">CONFEDERATION: {selectedTeam.confederation}</span>
                    <span className="meta-badge">GROUP {selectedTeam.group}</span>
                    <span className="meta-badge">TITLES: {selectedTeam.titles}</span>
                  </div>
                </div>
              </div>

              <div className="tcc-metrics-grid">
                <div className="tcc-card glass-panel radar-card">
                  <h3>TACTICAL DNA</h3>
                  <div className="radar-grid">
                    {radarData.map(stat => (
                      <div key={stat.subject} className="radar-metric">
                        <span className="radar-metric-name">{stat.subject}</span>
                        <div className="radar-metric-ring" style={{ borderColor: selectedTeam.color }}>
                          <span className="radar-metric-value">{stat.A}</span>
                          <div className="radar-metric-fill" style={{ width: `${stat.A}%`, background: selectedTeam.color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tcc-card glass-panel stats-card">
                  <h3>POWER RATINGS</h3>
                  <div className="power-bars">
                    {radarData.map(stat => (
                      <div key={stat.subject} className="power-row">
                        <span className="power-label">{stat.subject}</span>
                        <div className="power-bar-bg">
                          <motion.div 
                            className="power-bar-fill"
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.A}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            style={{ background: selectedTeam.color || '#00f0ff' }}
                          />
                        </div>
                        <span className="power-val">{stat.A}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tcc-card glass-panel matches-card">
                  <h3>UPCOMING DIRECTIVES</h3>
                  <div className="tcc-matches-list">
                    {teamMatches.length > 0 ? teamMatches.map(m => (
                      <div key={m.id} className="tcc-match-row">
                        <div className="tcc-match-date">{new Date(m.date).toLocaleDateString()}</div>
                        <div className="tcc-match-teams">
                          {m.homeTeam === selectedTeam.name ? 'vs ' + m.awayTeam : 'vs ' + m.homeTeam}
                        </div>
                        <div className="tcc-match-venue">{m.city}</div>
                      </div>
                    )) : (
                      <div className="tcc-no-matches">NO MATCH DATA FOUND</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
