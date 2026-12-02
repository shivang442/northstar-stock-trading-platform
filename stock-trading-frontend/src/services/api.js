import axios from 'axios'

export const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '')
export const WS_BASE = import.meta.env.VITE_WS_BASE_URL || `${API_BASE}/ws`

const api = axios.create({ baseURL: API_BASE, timeout: 12000, headers: { 'Content-Type': 'application/json' } })
api.interceptors.request.use(config => {
  const token = localStorage.getItem('northstar_access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem('northstar_access_token')
    localStorage.removeItem('northstar_user')
    if (!['/login', '/register'].includes(window.location.pathname)) window.location.href = '/login'
  }
  return Promise.reject(error)
})

export const authApi = {
  login: data => api.post('/api/v1/users/login', data).then(r => r.data),
  register: data => api.post('/api/v1/users/register', data).then(r => r.data),
  me: () => api.get('/api/v1/users/me').then(r => r.data),
  addFunds: (userId, amount) => api.post(`/api/v1/users/${userId}/funds/add`, null, { params: { amount } }).then(r => r.data)
}
export const marketApi = {
  stocks: () => api.get('/api/v1/market/stocks').then(r => r.data),
  stock: symbol => api.get(`/api/v1/market/stocks/${encodeURIComponent(symbol)}`).then(r => r.data)
}
export const portfolioApi = { mine: () => api.get('/api/v1/portfolio/me').then(r => r.data) }
export const ordersApi = {
  mine: () => api.get('/api/v1/orders/my-orders').then(r => r.data),
  place: data => api.post('/api/v1/orders', data).then(r => r.data)
}
export function errorMessage(error) {
  if (error.response?.data?.message) return error.response.data.message
  if (error.response?.status === 401) return 'Your session expired. Please sign in again.'
  if (error.code === 'ECONNABORTED') return 'The request timed out. Check that your backend is running.'
  if (!error.response) return 'Cannot reach the API Gateway. Check that the backend is running on ' + API_BASE
  return error.response.data?.error || error.message || 'Something went wrong.'
}
export default api
