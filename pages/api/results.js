const db = require('../../lib/db');

export default async function handler(req, res) {
  const results = await db.compileResults();
  res.json({ all: results, top5: results.slice(0,5) });
}
