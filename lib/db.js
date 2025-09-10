/**
 * Minimal Postgres DB layer using 'pg'.
 * Expects process.env.DATABASE_URL
 */
const { Pool } = require('pg');
const { v4: uuidv4 } = require('uuid');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function query(text, params) {
  const res = await pool.query(text, params);
  return res;
}

async function listTeams() {
  const res = await query('SELECT * FROM teams ORDER BY created_at ASC');
  return res.rows;
}

async function getTeam(id) {
  const res = await query('SELECT * FROM teams WHERE id = $1', [id]);
  return res.rows[0] || null;
}

async function createTeam({ name, problem, members = [] }) {
  const id = uuidv4();
  const res = await query(
    'INSERT INTO teams(id, name, problem, members) VALUES($1,$2,$3,$4) RETURNING *',
    [id, name, problem, JSON.stringify(members)]
  );
  return res.rows[0];
}

async function updateTeam(id, patch) {
  // simple patch: build SET clause
  const keys = Object.keys(patch);
  const vals = Object.values(patch);
  if (keys.length === 0) {
    const t = await getTeam(id);
    return t;
  }
  const sets = keys.map((k, i) => `${k}= $${i+2}`);
  const sql = `UPDATE teams SET ${sets.join(', ')} WHERE id = $1 RETURNING *`;
  const res = await query(sql, [id, ...vals]);
  return res.rows[0];
}

async function appendComment(id, comment) {
  const team = await getTeam(id);
  if (!team) throw new Error('Team not found');
  const comments = (team.comments || []).concat([comment]);
  const res = await query('UPDATE teams SET comments = $2 WHERE id = $1 RETURNING *', [id, JSON.stringify(comments)]);
  return res.rows[0];
}

async function appendFlag(id, flag) {
  const team = await getTeam(id);
  if (!team) throw new Error('Team not found');
  const flags = (team.flags || []).concat([flag]);
  const res = await query('UPDATE teams SET flags = $2 WHERE id = $1 RETURNING *', [id, JSON.stringify(flags)]);
  return res.rows[0];
}

async function advanceTeamToPresentation(id) {
  const res = await query('UPDATE teams SET round = $2 WHERE id = $1 RETURNING *', [id, 'presentation']);
  return res.rows[0];
}

async function markSelection(id, evaluatorId) {
  const team = await getTeam(id);
  if (!team) throw new Error('Team not found');
  const selections = Array.isArray(team.selections) ? team.selections.slice() : [];
  if (!selections.includes(evaluatorId)) selections.push(evaluatorId);
  const res = await query('UPDATE teams SET selections = $2 WHERE id = $1 RETURNING *', [id, JSON.stringify(selections)]);
  return res.rows[0];
}

async function compileResults() {
  const teams = await listTeams();
  // compute score = selections length
  const scored = teams.map(t => ({ ...t, score: (t.selections || []).length }));
  scored.sort((a,b)=> b.score - a.score);
  return scored;
}

module.exports = {
  pool,
  listTeams,
  getTeam,
  createTeam,
  updateTeam,
  appendComment,
  appendFlag,
  advanceTeamToPresentation,
  markSelection,
  compileResults
};
