import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { apiClient } from '@/api/client'
import { useAuthStore } from '@/stores/authStore'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'

export default function GoogleCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setAuth } = useAuthStore()
  const [error, setError] = useState('')

  useEffect(() => {
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    
    if (!code) {
      setError('Code d\'autorisation manquant')
      return
    }

    const handleCallback = async () => {
      try {
        const response = await apiClient.post('/auth/google/callback', {
          code,
          state,
          redirect_uri: window.location.origin + '/auth/google/callback'
        })

        if (response.data.success) {
          const { user, token } = response.data.data
          setAuth(user, token)
          toast.success('Connexion Google réussie!')
          
          // Redirect based on role
          if (user.roles.includes('patient')) {
            navigate('/patient')
          } else if (user.roles.includes('doctor')) {
            navigate('/doctor')
          } else if (user.roles.includes('admin') || user.roles.includes('super_admin')) {
            navigate('/admin')
          } else {
            navigate('/lab')
          }
        }
      } catch (err: any) {
        const message = err.response?.data?.message || 'Erreur lors de la connexion Google'
        setError(message)
        toast.error(message)
        
        // Redirect to login after 3 seconds
        setTimeout(() => {
          navigate('/login')
        }, 3000)
      }
    }

    handleCallback()
  }, [searchParams, navigate, setAuth])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-600 text-2xl">✕</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Erreur de connexion</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-400">Redirection vers la page de connexion...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-teal-500 animate-spin mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Connexion en cours...</h2>
        <p className="text-gray-500">Veuillez patienter pendant que nous finalisons votre connexion</p>
      </div>
    </div>
  )
}
