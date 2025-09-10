# Hackathon Showcase — Next.js + Vercel Postgres

This starter implements the hackathon flow (Projection + Evaluator) using **Vercel Postgres** (or any Postgres database).

## Features
- Public Projection page (`/`) showing teams and rounds.
- Evaluator auth (simple email/password set in env) at API level via cookie JWT.
- Teams API with per-round comments, flags, advancement and selection.
- Results API (`/api/results`) that compiles selections and returns top 5.
- DB migrations script `npm run init-db` to create necessary tables.

## Setup (local)
1. Copy `.env.example` to `.env.local` and set `DATABASE_URL` and other env vars.
2. `npm install`
3. `npm run init-db`  # creates tables in your Postgres
4. `npm run seed`     # seeds sample teams
5. `npm run dev`

## Deploy to Vercel
- Push repo to GitHub.
- Create a Vercel project and connect it.
- Set environment variables in Vercel (DATABASE_URL, JWT_SECRET, EVALUATOR_USER, EVALUATOR_PASS).
- Deploy — Vercel will run Next.js and API routes as serverless functions.

