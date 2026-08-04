import { pool } from './db.js'
import { sendAlert } from './alerts.js'

const REQUEST_TIMEOUT_MS = 10_000

export async function runCheck(monitorId) {
  const { rows } = await pool.query('SELECT * FROM monitors WHERE id = $1', [monitorId])
  const monitor = rows[0]
  if (!monitor) return

  const result = await ping(monitor.url)

  await pool.query(
    `INSERT INTO checks (monitor_id, status, status_code, response_time_ms, error)
     VALUES ($1, $2, $3, $4, $5)`,
    [monitorId, result.status, result.statusCode, result.responseTimeMs, result.error],
  )

  const statusChanged = monitor.last_status !== result.status
  if (statusChanged) {
    await pool.query('UPDATE monitors SET last_status = $1 WHERE id = $2', [result.status, monitorId])
    await recordIncidentTransition(monitorId, result.status)
    await sendAlert({ monitor, status: result.status, checkedAt: new Date().toISOString() })
  }
}

async function ping(url) {
  const startedAt = Date.now()
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const res = await fetch(url, { signal: controller.signal, redirect: 'follow' })
    const responseTimeMs = Date.now() - startedAt
    return {
      status: res.ok ? 'up' : 'down',
      statusCode: res.status,
      responseTimeMs,
      error: res.ok ? null : `HTTP ${res.status}`,
    }
  } catch (err) {
    return {
      status: 'down',
      statusCode: null,
      responseTimeMs: Date.now() - startedAt,
      error: err.name === 'AbortError' ? 'Request timed out' : err.message,
    }
  } finally {
    clearTimeout(timeout)
  }
}

async function recordIncidentTransition(monitorId, newStatus) {
  if (newStatus === 'down') {
    await pool.query(
      `INSERT INTO incidents (monitor_id, started_at) VALUES ($1, now())`,
      [monitorId],
    )
  } else {
    await pool.query(
      `UPDATE incidents SET resolved_at = now()
       WHERE monitor_id = $1 AND resolved_at IS NULL`,
      [monitorId],
    )
  }
}
