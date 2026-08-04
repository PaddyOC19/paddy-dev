import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'
import StatusBadge from '../components/StatusBadge'
import Sparkline from '../components/Sparkline'

const emptyForm = { name: '', url: '', intervalSeconds: 60 }

export default function DashboardPage() {
  const [monitors, setMonitors] = useState(null)
  const [error, setError] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [submitting, setSubmitting] = useState(false)
  const [expandedId, setExpandedId] = useState(null)
  const [checks, setChecks] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    if (!localStorage.getItem('status_monitor_token')) {
      navigate('/login')
      return
    }
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate])

  async function load() {
    try {
      const data = await api.listMonitors()
      setMonitors(data)
    } catch (err) {
      if (String(err.message).match(/token/i)) {
        localStorage.removeItem('status_monitor_token')
        navigate('/login')
        return
      }
      setError(err.message)
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      await api.createMonitor(form)
      setForm(emptyForm)
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this monitor? This also removes its check history.')) return
    await api.deleteMonitor(id)
    await load()
  }

  async function toggleExpand(id) {
    if (expandedId === id) {
      setExpandedId(null)
      return
    }
    setExpandedId(id)
    if (!checks[id]) {
      const data = await api.monitorChecks(id, 100)
      setChecks((prev) => ({ ...prev, [id]: data }))
    }
  }

  function logout() {
    localStorage.removeItem('status_monitor_token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-baseline justify-between mb-10">
          <h1 className="font-serif text-4xl">Dashboard</h1>
          <button onClick={logout} className="font-mono text-xs uppercase tracking-widest underline-link">
            Sign out
          </button>
        </div>

        <form onSubmit={handleCreate} className="border border-ink/15 p-6 mb-12">
          <h2 className="font-mono text-xs uppercase tracking-widest text-rust mb-4">Add monitor</h2>
          <div className="grid gap-4 sm:grid-cols-[1fr_2fr_auto]">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              className="border border-ink/30 px-3 py-2 bg-transparent text-sm focus:outline-none focus:border-ink"
            />
            <input
              placeholder="https://example.com"
              value={form.url}
              onChange={(e) => setForm({ ...form, url: e.target.value })}
              required
              type="url"
              className="border border-ink/30 px-3 py-2 bg-transparent text-sm focus:outline-none focus:border-ink"
            />
            <input
              placeholder="Interval (s)"
              value={form.intervalSeconds}
              onChange={(e) => setForm({ ...form, intervalSeconds: Number(e.target.value) })}
              type="number"
              min="15"
              className="border border-ink/30 px-3 py-2 bg-transparent text-sm w-32 focus:outline-none focus:border-ink"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-4 border border-ink px-6 py-2 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
          >
            {submitting ? 'Adding…' : 'Add'}
          </button>
        </form>

        {error && <p className="font-mono text-sm text-critical mb-6">{error}</p>}

        <div className="space-y-6">
          {monitors?.length === 0 && (
            <p className="text-ink/50 font-mono text-sm">No monitors yet — add one above.</p>
          )}

          {monitors?.map((m) => (
            <div key={m.id} className="border-t border-ink/15 pt-5">
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <button
                  onClick={() => toggleExpand(m.id)}
                  className="font-serif text-xl underline-link text-left"
                >
                  {m.name}
                </button>
                <div className="flex items-center gap-4">
                  <StatusBadge status={m.last_status} />
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="font-mono text-xs uppercase tracking-widest text-critical underline-link"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="font-mono text-xs text-ink/40 mt-1">
                {m.url} · every {m.interval_seconds}s
              </p>

              {expandedId === m.id && (
                <div className="mt-4">
                  {checks[m.id] ? (
                    <Sparkline
                      points={checks[m.id].map((c) => ({ y: c.response_time_ms ?? 0, checked_at: c.checked_at }))}
                    />
                  ) : (
                    <p className="text-sm text-ink/40 font-mono">Loading…</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
