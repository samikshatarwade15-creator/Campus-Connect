const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')
export const DEMO_USER_ID = '22222222-2222-2222-2222-222222222222'

async function request(path, options = {}) {
  if (!API_BASE) {
    throw new Error('CampusConnect API URL is not configured. Set VITE_API_BASE_URL.')
  }
  let response
  try {
    response = await fetch(`${API_BASE}/api${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', 'X-User-Id': DEMO_USER_ID, ...options.headers },
    })
  } catch {
    throw new Error('Could not reach the CampusConnect API. Make sure the backend is running, then try again.')
  }
  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const body = await response.json()
      message = body.detail || message
    } catch { /* keep the status message */ }
    if (message === 'DUPLICATE_REGISTRATION') message = 'You are already registered for this event.'
    if (message === 'EVENT_FULL') message = 'This event is full.'
    throw new Error(message)
  }
  if (response.status === 204) return null
  return response.json()
}

export const getEvents = (search = '') => request(`/events${search ? `?search=${encodeURIComponent(search)}` : ''}`)
export const getEvent = (id) => request(`/events/${encodeURIComponent(id)}`)
export const getRegistrations = () => request('/me/registrations')
export const registerForEvent = (eventId) => request('/registrations', { method: 'POST', body: JSON.stringify({ event_id: eventId }) })
