import { Queue, Worker } from 'bullmq'
import IORedis from 'ioredis'
import 'dotenv/config'
import { runCheck } from './checkRunner.js'

export const connection = new IORedis(process.env.REDIS_URL, {
  maxRetriesPerRequest: null,
})

export const checkQueue = new Queue('checks', { connection })

export function startWorker() {
  const worker = new Worker(
    'checks',
    async (job) => {
      await runCheck(job.data.monitorId)
    },
    { connection },
  )

  worker.on('failed', (job, err) => {
    console.error(`Check job ${job?.id} failed:`, err.message)
  })

  return worker
}

// One repeatable job per monitor, keyed so re-scheduling with a new
// interval replaces rather than duplicates.
export async function scheduleMonitor(monitor) {
  const jobId = `monitor-${monitor.id}`
  const [existingKey] = await getRepeatableKeyFor(jobId)
  if (existingKey) await checkQueue.removeRepeatableByKey(existingKey)

  await checkQueue.add(
    'run-check',
    { monitorId: monitor.id },
    {
      jobId,
      repeat: { every: monitor.interval_seconds * 1000 },
      removeOnComplete: { count: 0 },
      removeOnFail: { count: 50 },
    },
  )
}

async function getRepeatableKeyFor(jobId) {
  const repeatables = await checkQueue.getRepeatableJobs()
  const match = repeatables.find((r) => r.id === jobId)
  return match ? [match.key] : [undefined]
}

export async function unscheduleMonitor(monitorId) {
  const jobId = `monitor-${monitorId}`
  const [key] = await getRepeatableKeyFor(jobId)
  if (key) await checkQueue.removeRepeatableByKey(key)
}
