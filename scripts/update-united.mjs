// Pulls Manchester United's finished matches from ESPN's public scoreboard feeds
// and writes united.json for the site. Only matches marked final are counted.
// If anything goes wrong, the existing united.json is left untouched.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const TEAM_ID = "360"; // Manchester United on ESPN
const LEAGUES = ["eng.1", "uefa.champions", "eng.fa", "eng.league_cup", "uefa.europa"];
const OUT = new URL("../united.json", import.meta.url);

export function scoreOf(c) {
  const s = c && c.score;
  if (s == null) return null;
  const v = typeof s === "object" ? (s.value ?? s.displayValue) : s;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export function parseEvents(events, teamId = TEAM_ID) {
  const out = [];
  for (const ev of events || []) {
    const comp = ev.competitions && ev.competitions[0];
    if (!comp) continue;
    const type = (comp.status && comp.status.type) || (ev.status && ev.status.type) || {};
    const final = type.completed === true || type.state === "post";
    const name = String(type.name || "");
    if (!final || /POSTPONED|CANCELED|CANCELLED|ABANDONED|SUSPENDED/i.test(name)) continue;
    const cs = comp.competitors || [];
    const us = cs.find(c => String(c.id ?? (c.team && c.team.id)) === teamId);
    const them = cs.find(c => c !== us);
    if (!us || !them) continue;
    const a = scoreOf(us), b = scoreOf(them);
    if (a == null || b == null) continue;
    let result;
    if (us.winner === true) result = "W";
    else if (them.winner === true) result = "L";
    else result = a > b ? "W" : a < b ? "L" : "D";
    const pens = us.shootoutScore != null && them.shootoutScore != null;
    out.push({
      id: String(ev.id),
      date: ev.date,
      result,
      us: a, them: b,
      opponent: (them.team && (them.team.shortDisplayName || them.team.displayName)) || "their opponent",
      home: us.homeAway === "home",
      pens,
      competition: (ev.league && ev.league.name) || (ev.season && ev.season.slug) || ""
    });
  }
  return out;
}

export function summarize(matches) {
  const byId = new Map();
  for (const m of matches) byId.set(m.id, m);
  const done = [...byId.values()].sort((x, y) => new Date(x.date) - new Date(y.date));
  if (!done.length) return null;
  const last = done[done.length - 1];
  const lastWin = [...done].reverse().find(m => m.result === "W");
  const verb = { W: "won", D: "drew", L: "lost" }[last.result];
  const hi = Math.max(last.us, last.them), lo = Math.min(last.us, last.them);
  const where = last.home ? "against" : "at";
  return {
    lastResult: last.result,
    lastMatch: last.pens
      ? `${last.result === "W" ? "beat" : "lost to"} ${last.opponent} on penalties after ${last.us}–${last.them}`
      : `${verb} ${hi}–${lo} ${where} ${last.opponent}`,
    lastMatchDate: last.date.slice(0, 10),
    lastWin: lastWin ? lastWin.date.slice(0, 10) : null,
    form: done.slice(-5).map(m => m.result).join(""),
    updated: new Date().toISOString()
  };
}

async function fetchLeague(slug) {
  const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${slug}/teams/${TEAM_ID}/schedule`;
  const r = await fetch(url, { headers: { "user-agent": "jtech1256-portfolio" } });
  if (!r.ok) throw new Error(`${slug}: HTTP ${r.status}`);
  const j = await r.json();
  return parseEvents(j.events);
}

async function main() {
  const all = [];
  let ok = 0;
  for (const slug of LEAGUES) {
    try { all.push(...(await fetchLeague(slug))); ok++; }
    catch (e) { console.warn("skip", e.message); }
  }
  if (!ok || !all.length) { console.log("No finished matches found; leaving united.json alone."); return; }
  const next = summarize(all);
  if (!next || !next.lastWin) { console.log("Incomplete data; leaving united.json alone."); return; }
  if (existsSync(OUT)) {
    const prev = JSON.parse(readFileSync(OUT, "utf8"));
    const same = ["lastResult", "lastMatch", "lastMatchDate", "lastWin", "form"].every(k => prev[k] === next[k]);
    if (same) { console.log("No change."); return; }
  }
  writeFileSync(OUT, JSON.stringify(next, null, 2) + "\n");
  console.log("Updated:", next);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
