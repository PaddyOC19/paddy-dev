import 'dotenv/config'
import './proxy.js'
import express from 'express'
import cors from 'cors'
import { authRouter } from './routes/auth.js'
import { monitorsRouter } from './routes/monitors.js'
import { publicRouter } from './routes/public.js'
import { startWorker, scheduleMonitor } from './queue.js'
import { pool } from './db.js'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ ok: true }))
app.use('/api/auth', authRouter)
app.use('/api/monitors', monitorsRouter)
app.use('/api/public', publicRouter)

const port = process.env.PORT || 8787
app.listen(port, () => {
  console.log(`status-monitor API listening on :${port}`)
})

startWorker()
console.log('Check worker started.')

// Re-arm repeatable jobs for every existing monitor on boot, in case the
// queue's schedule state was lost (e.g. Redis restarted with no persistence).
const { rows: existingMonitors } = await pool.query('SELECT * FROM monitors')
await Promise.all(existingMonitors.map(scheduleMonitor))
console.log(`Scheduled ${existingMonitors.length} monitor(s).`)
