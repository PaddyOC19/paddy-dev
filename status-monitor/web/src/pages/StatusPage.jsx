import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import StatusBadge from '../components/StatusBadge'
import Sparkline from '../components/Sparkline'

export default function StatusPage() {
  const [monitors, setMonitors] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const data = await api.publicStatus()
        if (!cancelled) setMonitors(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      }
    }

    load()
    const interval = setInterval(load, 30_000)
    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  const allUp = monitors?.every((m) => m.status === 'up')

  return (
    <div className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-baseline justify-between mb-10">
          <h1 className="font-serif text-4xl">System Status</h1>
          <Link to="/login" className="font-mono text-xs uppercase tracking-widest underline-link">
            Admin →
          </Link>
        </div>

        {error && (
          <p className="font-mono text-sm text-critical mb-6">Couldn&rsquo;t load status: {error}</p>
        )}

        {monitors && monitors.length === 0 && (
          <p className="text-ink/50 font-mono text-sm">No monitors configured yet.</p>
        )}

        {monitors && monitors.length > 0 && (
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50 mb-8">
            {allUp ? 'All systems operational' : 'Some systems are experiencing issues'}
          </p>
        )}

        <div className="space-y-10">
          {monitors?.map((m) => (
            <div key={m.id} className="border-t border-ink/15 pt-6">
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h2 className="font-serif text-xl">{m.name}</h2>
                <StatusBadge status={m.status} />
              </div>
              <p className="font-mono text-xs text-ink/40 mt-1">{m.url}</p>

              <div className="mt-4 grid grid-cols-2 gap-6 font-mono text-xs text-ink/60 sm:max-w-xs">
                <div>
                  <p className="text-ink/40 uppercase tracking-widest mb-1">Uptime 24h</p>
                  <p className="text-ink text-sm">{m.uptime24h ?? '—'}{m.uptime24h != null ? '%' : ''}</p>
                </div>
                <div>
                  <p className="text-ink/40 uppercase tracking-widest mb-1">Uptime 7d</p>
                  <p className="text-ink text-sm">{m.uptime7d ?? '—'}{m.uptime7d != null ? '%' : ''}</p>
                </div>
              </div>

              <div className="mt-6">
                <Sparkline points={m.recentChecks.map((c) => ({ y: c.response_time_ms ?? 0, checked_at: c.checked_at }))} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
