const db = require('../../../lib/db');
const { verifyToken } = require('../../../lib/auth');

function getTokenFromCookie(cookieHeader) {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';').map(s=>s.trim());
  const tokenPart = parts.find(p=>p.startsWith('hackathon_token='));
  if (!tokenPart) return null;
  return tokenPart.split('=')[1];
}

export default async function handler(req, res) {
  const { id } = req.query;
  if (req.method === 'GET') {
    const t = await db.getTeam(id);
    if (!t) return res.status(404).json({ error: 'not found' });
    return res.json(t);
  }

  // Mutations require auth
  const cookieHeader = req.headers.cookie || '';
  const token = getTokenFromCookie(cookieHeader);
  const jwtData = verifyToken(token);
  if (!jwtData) return res.status(401).json({ ok: false, message: 'Auth required' });
  const evaluator = jwtData.evaluator.email;

  if (req.method === 'PATCH') {
    const { action, text, flag, round, select } = req.body || {};
    if (action === 'comment') {
      await db.appendComment(id, { round, evaluator, text, time: new Date().toISOString() });
      const t = await db.getTeam(id);
      return res.json(t);
    }
    if (action === 'flag') {
      await db.appendFlag(id, { round, evaluator, flag, time: new Date().toISOString() });
      const t = await db.getTeam(id);
      return res.json(t);
    }
    if (action === 'advance' && round === 'presentation') {
      await db.advanceTeamToPresentation(id);
      const t = await db.getTeam(id);
      return res.json(t);
    }
    if (action === 'select' && select === true) {
      await db.markSelection(id, evaluator);
      const t = await db.getTeam(id);
      return res.json(t);
    }
    // generic patch supported limited fields
    const allowed = ['round','name','problem'];
    const patch = {};
    for (const k of allowed) if (k in req.body) patch[k] = req.body[k];
    const updated = await db.updateTeam(id, patch);
    return res.json(updated);
  }

  res.status(405).end();
}
