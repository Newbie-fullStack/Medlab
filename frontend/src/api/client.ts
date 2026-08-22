import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios'
import toast from 'react-hot-toast'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: false, // Utiliser token-based auth au lieu de cookies
})

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    const locale = localStorage.getItem('locale') || 'fr'
    if (config.headers) {
      config.headers['Accept-Language'] = locale
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: Record<string, string[]> }>) => {
    if (error.response) {
      const { status, data } = error.response

      if (status === 401) {
        localStorage.removeItem('token')
        window.location.href = '/login'
        toast.error('Session expirée. Veuillez vous reconnecter.')
      } else if (status === 403) {
        toast.error('Accès refusé.')
      } else if (status === 404) {
        toast.error('Ressource introuvable.')
      } else if (status === 422 && data.errors) {
        const firstError = Object.values(data.errors)[0]?.[0]
        if (firstError) {
          toast.error(firstError)
        }
      } else if (status === 429) {
        toast.error('Trop de requêtes. Veuillez réessayer plus tard.')
      } else if (status >= 500) {
        toast.error('Erreur serveur. Veuillez réessayer.')
      } else if (data.message) {
        toast.error(data.message)
      }
    } else if (error.request) {
      toast.error('Erreur de connexion. Vérifiez votre connexion internet.')
    }

    return Promise.reject(error)
  }
)

export default apiClient
