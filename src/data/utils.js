/**
 * utils.js – Utility functions for FIFA 2026 app.
 */

/**
 * Convert a UTC date string to IST (Indian Standard Time) formatted string.
 */
export function toIST(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format a date for display.
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Get countdown values from now to a target date.
 */
export function getCountdown(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);
  const diff = target - now;

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, expired: false };
}

/**
 * Simple AI-style win probability (pseudo-random based on FIFA rankings).
 */
export function predictMatch(homeTeam, awayTeam, teamsData) {
  const home = teamsData[homeTeam];
  const away = teamsData[awayTeam];
  if (!home || !away) return { home: 33, draw: 34, away: 33 };

  const homeStrength = (100 - home.fifaRanking) + 5; // home advantage
  const awayStrength = 100 - away.fifaRanking;
  const total = homeStrength + awayStrength;

  const homeWin = Math.round((homeStrength / total) * 80 + 5);
  const awayWin = Math.round((awayStrength / total) * 80 + 5);
  const draw = 100 - homeWin - awayWin;

  return { home: homeWin, draw: Math.max(draw, 5), away: awayWin };
}

/**
 * Get the first upcoming match date (for the main countdown).
 */
export const TOURNAMENT_START = '2026-06-11T18:00:00Z';

/**
 * Format a large number with commas.
 */
export function formatNumber(num) {
  return num.toLocaleString('en-US');
}
