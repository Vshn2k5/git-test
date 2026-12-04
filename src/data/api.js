/**
 * api.js – Data fetch wrapper for FIFA 2026 app.
 * Currently reads from local JSON fixtures in /public/data/.
 * Can be swapped to a live API (e.g., football-data.org) later.
 */

const CACHE = {};

async function fetchJSON(path) {
  if (CACHE[path]) return CACHE[path];
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Failed to fetch ${path}: ${res.status}`);
  const data = await res.json();
  CACHE[path] = data;
  return data;
}

export async function getMatches() {
  return fetchJSON('/data/matches.json');
}

export async function getTeams() {
  return fetchJSON('/data/teams.json');
}

export async function getStadiums() {
  return fetchJSON('/data/stadiums.json');
}

export async function getGroups() {
  return fetchJSON('/data/groups.json');
}

export function getTeamByName(teams, name) {
  return teams[name] || null;
}

export function getMatchesByGroup(matches, group) {
  return matches.filter(m => m.group === group);
}

export function getMatchesByTeam(matches, teamName) {
  return matches.filter(m => m.homeTeam === teamName || m.awayTeam === teamName);
}

export function getUpcomingMatches(matches) {
  const now = new Date();
  return matches
    .filter(m => new Date(m.date) > now)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}
