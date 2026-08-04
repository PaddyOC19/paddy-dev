const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8787'

function authHeaders() {
  const token = localStorage.getItem('status_monitor_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Request failed (${res.status})`)
  }
  if (res.status === 204) return null
  return res.json()
}

export const api = {
  login(password) {
    return fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    }).then(handle)
  },

  publicStatus() {
    return fetch(`${API_URL}/api/public/status`).then(handle)
  },

  listMonitors() {
    return fetch(`${API_URL}/api/monitors`, { headers: authHeaders() }).then(handle)
  },

  createMonitor(data) {
    return fetch(`${API_URL}/api/monitors`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle)
  },

  updateMonitor(id, data) {
    return fetch(`${API_URL}/api/monitors/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify(data),
    }).then(handle)
  },

  deleteMonitor(id) {
    return fetch(`${API_URL}/api/monitors/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    }).then(handle)
  },

  monitorChecks(id, limit = 100) {
    return fetch(`${API_URL}/api/monitors/${id}/checks?limit=${limit}`, {
      headers: authHeaders(),
    }).then(handle)
  },
}
