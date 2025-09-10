const db = require('../../lib/db');

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const teams = await db.listTeams();
    return res.json(teams);
  }
  if (req.method === 'POST') {
    const { name, problem, members } = req.body || {};
    if (!name) return res.status(400).json({ error: 'name required' });
    const t = await db.createTeam({ name, problem, members });
    return res.status(201).json(t);
  }
  res.status(405).end();
}
