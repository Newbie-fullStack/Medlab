import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Alert } from '@/components/ui/Alert'
import toast from 'react-hot-toast'
import { CheckCircle2 } from 'lucide-react'

export default function ResetPassword() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const email = searchParams.get('email') || ''

  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password !== confirm) { setError('Les mots de passe ne correspondent pas.'); return }
    if (password.length < 8) { setError('Le mot de passe doit contenir au moins 8 caractères.'); return }
    setIsLoading(true)
    setError('')
    try {
      await apiClient.post('/auth/reset-password', { token, email, password, password_confirmation: confirm })
      setDone(true)
      toast.success('Mot de passe réinitialisé !')
      setTimeout(() => navigate('/login'), 2000)
    } catch {
      setError('Lien invalide ou expiré. Veuillez recommencer.')
    } finally {
      setIsLoading(false)
    }
  }

  if (done) {
    return (
      <div className="animate-fade-in text-center">
        <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-teal-500" />
        </div>
        <h2 className="text-2xl font-display font-bold text-navy mb-2">Mot de passe mis à jour !</h2>
        <p className="text-gray-600 text-sm">Redirection vers la connexion...</p>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-display font-bold text-navy mb-2">Nouveau mot de passe</h2>
      <p className="text-gray-600 mb-6 text-sm">Choisissez un mot de passe sécurisé (min. 8 caractères).</p>
      {error && <Alert variant="error" className="mb-4">{error}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Nouveau mot de passe" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required helperText="Minimum 8 caractères" />
        <Input label="Confirmer le mot de passe" type="password" placeholder="••••••••" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        <Button type="submit" className="w-full" isLoading={isLoading}>Réinitialiser le mot de passe</Button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-6">
        <Link to="/login" className="text-teal hover:text-teal-600 font-medium">Retour à la connexion</Link>
      </p>
    </div>
  )
}
