import 'dotenv/config'

export async function sendAlert({ monitor, status, checkedAt }) {
  const label = status === 'up' ? 'RECOVERED' : 'DOWN'
  console.log(`[alert] ${monitor.name} is ${label} (${monitor.url})`)

  const webhookUrl = process.env.ALERT_WEBHOOK_URL
  if (!webhookUrl) return

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        monitor: { id: monitor.id, name: monitor.name, url: monitor.url },
        status,
        checkedAt,
      }),
    })
  } catch (err) {
    console.error('Failed to deliver alert webhook:', err.message)
  }
}
