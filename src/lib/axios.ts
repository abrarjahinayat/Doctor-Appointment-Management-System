import axios from 'axios'
import { useStore } from './store'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE || 'https://appointment-manager-node.onrender.com/api/v1',
})

// Add token automatically if logged in
api.interceptors.request.use((config) => {
  const token = useStore.getState().token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Handle 401 Unauthorized globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401) {
      useStore.getState().clearUser()
      if (typeof window !== 'undefined') window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)
