import { apiRequest } from './api'

export function submitEnquiry(data) {
  return apiRequest('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}
