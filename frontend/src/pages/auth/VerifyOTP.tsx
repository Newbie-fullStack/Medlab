import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import { apiClient } from '@/api/client'
import { useAuthStore } from '@/stores/authStore'
import { Mail, ArrowLeft } from 'lucide-react'
import type { User } from '@/types'

export default function VerifyOTP() {
  useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { setAuth } = useAuthStore()
  const { email } = location.state || {}

  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [resendTimer, setResendTimer] = useState(60)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  const getDashboard = (user: User) => {
    if (user.roles.includes('patient'))                                    return '/patient'
    if (user.roles.includes('doctor'))                                     return '/doctor'
    if (user.roles.includes('admin') || user.roles.includes('super_admin')) return '/admin'
    return '/lab'
  }

  const handleVerify = async () => {
    const emailOtp = otp.join('')
    if (emailOtp.length !== 6) {
      setError('Veuillez entrer les 6 chiffres du code')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const res = await apiClient.post<{ success: boolean; data: { user: User; token: string } }>(
        '/auth/verify-email',
        { identifier: email, otp: emailOtp, type: 'email' }
      )

      const { user, token } = res.data.data
      setAuth(user, token)
      toast.success('Compte vérifié ! Bienvenue sur MEDLAB.')
      navigate(getDashboard(user), { replace: true })
    } catch {
      setError('Code de vérification invalide ou expiré')
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)
    setError('')

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6).replace(/\D/g, '').split('')
    const newOtp = [...otp]
    pastedData.forEach((digit, i) => {
      if (i < 6) newOtp[i] = digit
    })
    setOtp(newOtp)
    const focusIndex = Math.min(pastedData.length, 5)
    inputRefs.current[focusIndex]?.focus()
  }

  const handleResend = async () => {
    try {
      await apiClient.post('/auth/resend-otp', {
        identifier: email,
        type: 'email',
        purpose: 'registration',
      })
      toast.success('Code renvoyé à votre email')
      setResendTimer(60)
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
    } catch (err) {
      toast.error('Erreur lors du renvoi du code')
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image/Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-900 via-navy to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80')] bg-cover bg-center opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent"></div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div>
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="MedLab Maroc" 
                className="h-12 w-12 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="text-2xl font-bold">MedLab Maroc</span>
            </div>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Sécurité<br />avant tout
            </h2>
            <p className="text-lg text-white/80 max-w-md">
              Votre compte est protégé par une vérification en deux étapes. Entrez le code envoyé à votre email pour continuer.
            </p>
            
            <div className="flex items-center gap-4 mt-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Mail className="w-5 h-5 text-teal-300" />
                <span className="text-sm">{email || 'votre@email.com'}</span>
              </div>
            </div>
          </div>
          
          <div className="text-sm text-white/60">
            © 2024 MedLab Maroc. Tous droits réservés.
          </div>
        </div>
      </div>

      {/* Right Side - OTP Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <img 
              src="/logo.png" 
              alt="MedLab Maroc" 
              className="h-10 w-10 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="text-xl font-bold text-navy">MedLab Maroc</span>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            {/* Back Button */}
            <Link to="/register" className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-600 transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Retour</span>
            </Link>

            <div className="mb-8">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mb-4">
                <Mail className="w-8 h-8 text-teal-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Vérification
              </h1>
              <p className="text-gray-500">
                Entrez le code de 6 chiffres envoyé à <span className="font-medium text-gray-700">{email || 'votre email'}</span>
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
                {error}
              </div>
            )}

            {/* OTP Inputs */}
            <div className="flex justify-center gap-3 mb-6">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                />
              ))}
            </div>

            <button 
              onClick={handleVerify}
              disabled={isLoading || otp.some(d => !d)}
              className="w-full py-3 bg-teal-500 hover:bg-teal-600 disabled:bg-teal-300 text-white rounded-xl font-semibold transition-all mb-4"
            >
              {isLoading ? 'Vérification...' : 'Vérifier'}
            </button>

            <div className="text-center">
              <p className="text-gray-500 text-sm mb-2">Vous n'avez pas reçu le code ?</p>
              {resendTimer > 0 ? (
                <p className="text-gray-400 text-sm">
                  Renvoyer dans <span className="font-medium text-teal-600">{resendTimer}s</span>
                </p>
              ) : (
                <button
                  onClick={handleResend}
                  className="text-teal-600 hover:text-teal-700 font-semibold text-sm transition-colors"
                >
                  Renvoyer le code
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
