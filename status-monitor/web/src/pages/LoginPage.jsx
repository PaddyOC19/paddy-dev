import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function LoginPage() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const { token } = await api.login(password)
      localStorage.setItem('status_monitor_token', token)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <h1 className="font-serif text-3xl mb-8">Admin login</h1>

        <label className="block font-mono text-xs uppercase tracking-widest text-ink/50 mb-2">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-ink/30 px-4 py-3 bg-transparent focus:outline-none focus:border-ink"
          autoFocus
        />

        {error && <p className="mt-3 font-mono text-sm text-critical">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full border border-ink py-3 font-mono text-xs uppercase tracking-widest hover:bg-ink hover:text-paper transition-colors disabled:opacity-50"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
