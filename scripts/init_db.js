/**
 * Simple DB init script that creates tables needed for the demo.
 * Usage: node scripts/init_db.js
 *
 * Make sure DATABASE_URL is set in env.
 */
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function init() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // teams table
    await client.query(`
      CREATE TABLE IF NOT EXISTS teams (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        problem TEXT,
        members JSONB,
        round TEXT NOT NULL DEFAULT 'design',
        flags JSONB DEFAULT '[]'::jsonb,
        comments JSONB DEFAULT '[]'::jsonb,
        selections JSONB DEFAULT '[]'::jsonb,
        created_at TIMESTAMP DEFAULT now()
      );
    `);
    // evaluators table (optional)
    await client.query(`
      CREATE TABLE IF NOT EXISTS evaluators (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        display_name TEXT,
        created_at TIMESTAMP DEFAULT now()
      );
    `);
    await client.query('COMMIT');
    console.log('DB initialized.');
  } catch (e) {
    await client.query('ROLLBACK');
    console.error('Init failed', e);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

init();
