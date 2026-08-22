import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiClient } from '@/api/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Alert } from '@/components/ui/Alert'
import { CheckCircle2, ArrowLeft } from 'lucide-react'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await apiClient.post('/auth/forgot-password', { email })
      setSent(true)
    } catch {
      setError('Aucun compte associé à cet email.')
    } finally {
      setIsLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="animate-fade-in text-center">
        <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-teal-500" />
        </div>
        <h2 className="text-2xl font-display font-bold text-navy mb-2">Email envoyé !</h2>
        <p className="text-gray-600 mb-6 text-sm">
          Un lien de réinitialisation a été envoyé à <strong>{email}</strong>.<br />
          Vérifiez votre boîte mail (et les spams).
        </p>
        <Link to="/login" className="inline-flex items-center gap-2 text-teal-600 hover:underline text-sm font-medium">
          <ArrowLeft size={16} /> Retour à la connexion
        </Link>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-display font-bold text-navy mb-2">Mot de passe oublié</h2>
      <p className="text-gray-600 mb-6 text-sm">Entrez votre email pour recevoir un lien de réinitialisation.</p>
      {error && <Alert variant="error" className="mb-4">{error}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email" type="email" placeholder="vous@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
        <Button type="submit" className="w-full" isLoading={isLoading}>Envoyer le lien</Button>
      </form>
      <p className="text-center text-sm text-gray-600 mt-6">
        <Link to="/login" className="text-teal hover:text-teal-600 font-medium inline-flex items-center gap-1">
          <ArrowLeft size={14} /> Retour à la connexion
        </Link>
      </p>
    </div>
  )
}
