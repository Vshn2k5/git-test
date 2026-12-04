import { useState, useEffect } from 'react';
import { getGroups, getTeams } from '../data/api';
import './Groups.css';

export default function Groups() {
  const [groups, setGroups] = useState({});
  const [teams, setTeams] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getGroups(), getTeams()]).then(([g, t]) => {
      setGroups(g);
      setTeams(t);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="groups-page container" id="groups-page">
        <div className="page-header">
          <h1 className="page-title">Group Standings</h1>
        </div>
        <div className="groups-grid">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="skeleton-card glass-card" style={{ height: 280 }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="groups-page container" id="groups-page">
      <div className="page-header">
        <h1 className="page-title">Group Standings</h1>
        <p className="page-subtitle">Live standings for all 12 groups</p>
      </div>

      <div className="groups-grid">
        {Object.entries(groups).map(([groupName, group]) => (
          <div key={groupName} className="group-table glass-card" id={`group-${groupName}`}>
            <div className="group-table__header">
              <h3 className="group-table__title">Group {groupName}</h3>
            </div>
            <table className="group-table__table">
              <thead>
                <tr>
                  <th className="group-table__th group-table__th--team">Team</th>
                  <th className="group-table__th">P</th>
                  <th className="group-table__th">W</th>
                  <th className="group-table__th">D</th>
                  <th className="group-table__th">L</th>
                  <th className="group-table__th">GD</th>
                  <th className="group-table__th group-table__th--pts">Pts</th>
                </tr>
              </thead>
              <tbody>
                {group.teams.map((team, idx) => {
                  const teamData = teams[team.name] || {};
                  return (
                    <tr key={team.name} className={`group-table__row ${idx < 2 ? 'group-table__row--qualify' : ''}`}>
                      <td className="group-table__td group-table__td--team">
                        <span className="group-table__pos">{idx + 1}</span>
                        <span className="group-table__flag">{teamData.flag || '🏳️'}</span>
                        <span className="group-table__name">{team.name}</span>
                      </td>
                      <td className="group-table__td number">{team.played}</td>
                      <td className="group-table__td number">{team.won}</td>
                      <td className="group-table__td number">{team.drawn}</td>
                      <td className="group-table__td number">{team.lost}</td>
                      <td className="group-table__td number">{team.gd > 0 ? `+${team.gd}` : team.gd}</td>
                      <td className="group-table__td group-table__td--pts number">{team.points}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
