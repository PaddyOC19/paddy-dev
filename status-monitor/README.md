# Status Monitor

A self-hosted uptime monitor: schedule health checks against any URL, record
response time and status history, alert on state changes, and publish a
public status page. Built to be a backend-heavy portfolio piece — the
interesting parts are the job scheduling, time-series storage, and
alerting, not the UI.

Two apps in this folder:

- **`server/`** — Node/Express API + a BullMQ worker that runs the checks.
- **`web/`** — React/Vite frontend: a public status page (`/`) and a
  password-protected dashboard (`/login`, `/dashboard`) for managing
  monitors.

## Architecture

```
┌──────────┐   schedules    ┌────────────┐   HTTP GET    ┌──────────────┐
│ Postgres │◄──────────────►│ BullMQ +   │──────────────►│ monitored URL │
│ (monitors,│   check jobs   │ Redis      │                └──────────────┘
│  checks,  │                │ (in the    │
│  incidents)│◄──────────────│ Express    │
└──────────┘   read/write    │ process)   │
      ▲                      └─────┬──────┘
      │                            │ on status flip
      │                      ┌─────▼──────┐
      │      REST API        │  alerts.js  │──► webhook (optional)
      └──────────────────────┤ (console +  │
                              │  webhook)   │
                              └────────────┘
```

- Each monitor gets a BullMQ **repeatable job** at its own interval — this is
  the piece that makes the case for "backend-leaning": no polling loop, no
  cron process to babysit, jobs survive process restarts because they live
  in Redis.
- Every check is a row in `checks` (status, status code, response time,
  error). Uptime % is computed on read (`count(up) / count(*)` over a
  window), not maintained as a running counter — simple and correct, and
  fine at this scale.
- A status *transition* (up→down or down→up) writes to `incidents` and
  fires `alerts.js` (always logs; POSTs to `ALERT_WEBHOOK_URL` if set).
  Email alerting isn't wired up — plugging in Resend/SendGrid there is a
  ~20 line addition once you have an account for one.

## Local development

Requires Postgres and Redis running locally (or point `DATABASE_URL` /
`REDIS_URL` at hosted ones).

```bash
# 1. Database
createdb status_monitor   # or: psql -c "CREATE DATABASE status_monitor"

# 2. Backend
cd server
cp .env.example .env      # fill in DATABASE_URL, REDIS_URL, JWT_SECRET, ADMIN_PASSWORD
npm install
npm run migrate           # creates tables
npm run dev                # API on :8787, runs the check worker in-process

# 3. Frontend (separate terminal)
cd ../web
npm install
npm run dev                # on :5190, talks to http://localhost:8787
```

Open `http://localhost:5190` for the public status page, or `/login` with
the `ADMIN_PASSWORD` you set to reach the dashboard and add monitors.

If your outbound network goes through a corporate/sandboxed proxy, the
server reads `HTTPS_PROXY`/`HTTP_PROXY` automatically (see `src/proxy.js`)
— Node's built-in `fetch` doesn't pick these up on its own.

## Deploying

This needs a real Postgres + Redis instance and a long-running Node
process (the worker runs in-process with the API, so it can't be a
serverless function) — Railway, Render, or Fly.io all fit:

- Provision Postgres + Redis (most of these platforms offer both as
  one-click add-ons).
- Deploy `server/` as a web service; set the env vars from `.env.example`;
  run `npm run migrate` once (a release/deploy hook, or manually).
- Deploy `web/` as a static site (`npm run build` → `dist/`) with
  `VITE_API_URL` set to the deployed API's URL.
- Set a real `JWT_SECRET` and `ADMIN_PASSWORD` — the `.env.example`
  defaults are for local dev only.

Once deployed, link the public status page from the portfolio's Projects
section (`src/data.js` → `projects` → the status-monitor entry's `liveUrl`).
