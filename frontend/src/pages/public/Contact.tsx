import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react'
import axios from 'axios'

const centers = [
  { city: 'Casablanca', address: '45 Boulevard Moulay Youssef, Maarif', phone: '+212 5 22-XX-XX-XX', hours: 'Lun–Sam : 7h30–19h00', color: '#00C9A7' },
  { city: 'Rabat', address: '12 Avenue Hassan II, Agdal', phone: '+212 5 37-XX-XX-XX', hours: 'Lun–Sam : 7h30–18h30', color: '#3B82F6' },
  { city: 'Marrakech', address: '8 Rue Ibn Toumert, Guéliz', phone: '+212 5 24-XX-XX-XX', hours: 'Lun–Sam : 8h00–19h00', color: '#8B5CF6' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000'
      await axios.post(`${apiUrl}/api/v1/contact-messages`, form)
      setSent(true)
    } catch (err) {
      setError('Erreur lors de l\'envoi du message. Veuillez réessayer.')
      console.error(err)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative container mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <MessageSquare size={14} /> Nous sommes à votre écoute
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">Contactez-nous</h1>
            <p className="text-navy-200 text-xl max-w-xl mx-auto">Notre équipe répond sous 24h à toutes vos demandes.</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="bg-white rounded-3xl p-8 border border-warm-300 shadow-sm">
              <h2 className="text-2xl font-display font-bold text-navy mb-6">Envoyer un message</h2>
              {sent ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={32} className="text-teal-500" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-navy mb-2">Message envoyé !</h3>
                  <p className="text-navy-400">Nous vous répondrons dans les 24h.</p>
                  <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }} className="mt-6 text-sm text-teal-600 hover:underline">
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 text-sm">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">Nom complet *</label>
                      <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Mohammed Alami" className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">Téléphone</label>
                      <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+212 6XX-XXXXXX" className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Email *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="vous@email.com" className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Sujet *</label>
                    <select required value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm bg-white">
                      <option value="">Choisir un sujet</option>
                      <option>Demande d'information sur une analyse</option>
                      <option>Prise de rendez-vous</option>
                      <option>Résultats & interprétation</option>
                      <option>Facturation & devis</option>
                      <option>Partenariat médecin</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Message *</label>
                    <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Décrivez votre demande..." className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm resize-none" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold text-navy transition-all hover:scale-[1.01] hover:shadow-lg disabled:opacity-70" style={{ background: 'linear-gradient(135deg,#00C9A7,#00A186)' }}>
                    {loading ? <span className="animate-spin w-5 h-5 border-2 border-navy/30 border-t-navy rounded-full" /> : <><Send size={18} /> Envoyer le message</>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
            {/* Quick contact */}
            <div className="bg-white rounded-3xl p-8 border border-warm-300">
              <h3 className="text-lg font-display font-bold text-navy mb-5">Contact direct</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Téléphone principal', val: '+212 5 22-XX-XX-XX', color: 'text-teal-600', bg: 'bg-teal-50' },
                  { icon: Mail, label: 'Email', val: 'contact@medlab-maroc.ma', color: 'text-blue-600', bg: 'bg-blue-50' },
                  { icon: Clock, label: 'Urgences biologiques', val: '24h/24 · 7j/7', color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((c, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                      <c.icon size={18} className={c.color} />
                    </div>
                    <div>
                      <p className="text-xs text-navy-400">{c.label}</p>
                      <p className="text-navy font-medium text-sm">{c.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Centers */}
            <div className="space-y-4">
              {centers.map((c, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i + 0.3 }} className="bg-white rounded-2xl p-6 border border-warm-300 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}15` }}>
                      <MapPin size={18} style={{ color: c.color }} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-display font-bold text-navy">{c.city}</h4>
                        <span className="text-xs px-2.5 py-1 rounded-full font-medium text-white" style={{ background: c.color }}>Ouvert</span>
                      </div>
                      <p className="text-navy-400 text-xs mb-1">{c.address}</p>
                      <p className="text-navy-400 text-xs flex items-center gap-1"><Phone size={11} /> {c.phone}</p>
                      <p className="text-navy-400 text-xs flex items-center gap-1 mt-0.5"><Clock size={11} /> {c.hours}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
