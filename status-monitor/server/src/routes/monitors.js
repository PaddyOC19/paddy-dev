import { Router } from 'express'
import { pool } from '../db.js'
import { requireAuth } from '../middleware/auth.js'
import { scheduleMonitor, unscheduleMonitor } from '../queue.js'

export const monitorsRouter = Router()
monitorsRouter.use(requireAuth)

monitorsRouter.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM monitors ORDER BY created_at ASC')
  res.json(rows)
})

monitorsRouter.post('/', async (req, res) => {
  const { name, url, intervalSeconds } = req.body || {}
  if (!name || !url) return res.status(400).json({ error: 'name and url are required' })

  const interval = Number(intervalSeconds) || 60
  const { rows } = await pool.query(
    `INSERT INTO monitors (name, url, interval_seconds) VALUES ($1, $2, $3) RETURNING *`,
    [name, url, interval],
  )
  const monitor = rows[0]
  await scheduleMonitor(monitor)
  res.status(201).json(monitor)
})

monitorsRouter.patch('/:id', async (req, res) => {
  const { id } = req.params
  const { name, url, intervalSeconds } = req.body || {}

  const { rows } = await pool.query(
    `UPDATE monitors SET
       name = COALESCE($1, name),
       url = COALESCE($2, url),
       interval_seconds = COALESCE($3, interval_seconds)
     WHERE id = $4
     RETURNING *`,
    [name ?? null, url ?? null, intervalSeconds ?? null, id],
  )
  const monitor = rows[0]
  if (!monitor) return res.status(404).json({ error: 'Not found' })

  await scheduleMonitor(monitor)
  res.json(monitor)
})

monitorsRouter.delete('/:id', async (req, res) => {
  const { id } = req.params
  await unscheduleMonitor(id)
  await pool.query('DELETE FROM monitors WHERE id = $1', [id])
  res.status(204).end()
})

monitorsRouter.get('/:id/checks', async (req, res) => {
  const { id } = req.params
  const limit = Math.min(Number(req.query.limit) || 100, 500)

  const { rows } = await pool.query(
    `SELECT id, status, status_code, response_time_ms, error, checked_at
     FROM checks WHERE monitor_id = $1
     ORDER BY checked_at DESC LIMIT $2`,
    [id, limit],
  )
  res.json(rows.reverse())
})
