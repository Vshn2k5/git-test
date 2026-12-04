import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Bracket.css';

// Mock knockout data
const initialBracket = {
  rounds: [
    {
      name: 'Round of 32',
      matches: Array.from({length: 16}).map((_, i) => ({ id: `r32-${i}`, team1: 'TBD', team2: 'TBD', score1: null, score2: null }))
    },
    {
      name: 'Round of 16',
      matches: Array.from({length: 8}).map((_, i) => ({ id: `r16-${i}`, team1: 'TBD', team2: 'TBD', score1: null, score2: null }))
    },
    {
      name: 'Quarter Finals',
      matches: [
        { id: 'qf-1', team1: 'Argentina', team2: 'Netherlands', score1: 2, score2: 1, winner: 1 },
        { id: 'qf-2', team1: 'Brazil', team2: 'Spain', score1: 3, score2: 2, winner: 1 },
        { id: 'qf-3', team1: 'France', team2: 'England', score1: 1, score2: 2, winner: 2 },
        { id: 'qf-4', team1: 'Portugal', team2: 'Germany', score1: 0, score2: 2, winner: 2 }
      ]
    },
    {
      name: 'Semi Finals',
      matches: [
        { id: 'sf-1', team1: 'Argentina', team2: 'Brazil', score1: null, score2: null },
        { id: 'sf-2', team1: 'England', team2: 'Germany', score1: null, score2: null }
      ]
    },
    {
      name: 'Final',
      matches: [
        { id: 'f-1', team1: 'TBD', team2: 'TBD', score1: null, score2: null }
      ]
    }
  ]
};

export default function Bracket() {
  const [bracket] = useState(initialBracket);

  return (
    <div className="bracket-page">
      <div className="bracket-header">
        <h1 className="text-gradient">KNOCKOUT STAGE</h1>
        <div className="scanline-thin"></div>
      </div>

      <div className="bracket-container scrollable-hud">
        <div className="bracket-scroll-area">
          {bracket.rounds.map((round, rIndex) => (
            <div key={round.name} className="bracket-round">
              <h3 className="round-title">{round.name}</h3>
              <div className="round-matches">
                {round.matches.map((match, mIndex) => (
                  <motion.div 
                    key={match.id} 
                    className="bracket-match glass-panel"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: rIndex * 0.1 + mIndex * 0.05 }}
                    whileHover={{ scale: 1.05, borderColor: 'var(--neon-blue)' }}
                  >
                    <div className={`match-team ${match.winner === 1 ? 'winner' : ''}`}>
                      <span className="team-name">{match.team1}</span>
                      <span className="team-score">{match.score1 !== null ? match.score1 : '-'}</span>
                    </div>
                    <div className="match-divider"></div>
                    <div className={`match-team ${match.winner === 2 ? 'winner' : ''}`}>
                      <span className="team-name">{match.team2}</span>
                      <span className="team-score">{match.score2 !== null ? match.score2 : '-'}</span>
                    </div>
                    
                    {/* Connectors for next round */}
                    {rIndex < bracket.rounds.length - 1 && (
                      <div className={`connector connector-${mIndex % 2 === 0 ? 'top' : 'bottom'}`}></div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
