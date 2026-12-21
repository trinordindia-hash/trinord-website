const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const tokenKey = 'trinord-admin-token'

export function mediaUrl(url) {
  return url?.startsWith('/api/content/media/') ? base + url : url
}

export async function apiRequest(path, options = {}) {
  const { admin, ...request } = options
  const headers = new Headers(request.headers)
  if (admin) headers.set('Authorization', 'Bearer ' + localStorage.getItem(tokenKey))
  if (request.body && !(request.body instanceof FormData) && typeof request.body !== 'string') {
    headers.set('Content-Type', 'application/json')
    request.body = JSON.stringify(request.body)
  }
  const response = await fetch(base + path, { ...request, headers })
  if (admin && response.status === 401) {
    localStorage.removeItem(tokenKey)
    window.location.replace('/admin/login' + window.location.hash)
    throw new Error('Sign in again to continue.')
  }
  if (response.status === 204) return null
  const body = await response.json().catch(() => null)
  if (!response.ok || !body) throw new Error(body?.message || 'Unable to reach the API. Please try again.')
  return body
}

export const adminRequest = (path, options) => apiRequest('/api/' + path, { ...options, admin: true })
