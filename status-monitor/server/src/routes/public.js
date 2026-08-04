import { Router } from 'express'
import { pool } from '../db.js'

export const publicRouter = Router()

publicRouter.get('/status', async (req, res) => {
  const { rows: monitors } = await pool.query(
    `SELECT id, name, url, last_status, created_at FROM monitors ORDER BY created_at ASC`,
  )

  const results = await Promise.all(
    monitors.map(async (m) => {
      const uptime24h = await uptimeOver(m.id, '24 hours')
      const uptime7d = await uptimeOver(m.id, '7 days')
      const { rows: recent } = await pool.query(
        `SELECT status, response_time_ms, checked_at FROM checks
         WHERE monitor_id = $1 ORDER BY checked_at DESC LIMIT 50`,
        [m.id],
      )
      const { rows: lastCheckRows } = await pool.query(
        `SELECT checked_at FROM checks WHERE monitor_id = $1 ORDER BY checked_at DESC LIMIT 1`,
        [m.id],
      )

      return {
        id: m.id,
        name: m.name,
        url: m.url,
        status: m.last_status,
        lastCheckedAt: lastCheckRows[0]?.checked_at ?? null,
        uptime24h,
        uptime7d,
        recentChecks: recent.reverse(),
      }
    }),
  )

  res.json(results)
})

async function uptimeOver(monitorId, interval) {
  const { rows } = await pool.query(
    `SELECT
       count(*) FILTER (WHERE status = 'up') AS up_count,
       count(*) AS total_count
     FROM checks
     WHERE monitor_id = $1 AND checked_at >= now() - $2::interval`,
    [monitorId, interval],
  )
  const { up_count: up, total_count: total } = rows[0]
  if (Number(total) === 0) return null
  return Math.round((Number(up) / Number(total)) * 1000) / 10
}
