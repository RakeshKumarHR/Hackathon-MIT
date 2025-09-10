const { signEvaluator, setAuthCookie } = require('../../../lib/auth');

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { user, pass } = req.body || {};
  if (user === process.env.EVALUATOR_USER && pass === process.env.EVALUATOR_PASS) {
    const token = signEvaluator({ email: user });
    setAuthCookie(res, token);
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false, message: 'Invalid credentials' });
}
