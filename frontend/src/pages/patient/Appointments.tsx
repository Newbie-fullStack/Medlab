import { useState, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, Plus, X, CheckCircle2, AlertCircle } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import DateTimePicker from '@/components/ui/DateTimePicker'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface Appointment {
  id: number
  slot_datetime: string
  type: 'lab' | 'home'
  status: string
  address?: string
  notes?: string
  order?: { items?: Array<{ item_name: string }> }
}
interface ApptPage { data: Appointment[]; total: number }

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'info' | 'danger' }> = {
  confirmed:  { label: 'Confirmé',   variant: 'success' },
  pending:    { label: 'En attente', variant: 'warning' },
  collected:  { label: 'Prélevé',    variant: 'info' },
  processing: { label: 'En cours',   variant: 'info' },
  ready:      { label: 'Prêt',       variant: 'success' },
  cancelled:  { label: 'Annulé',     variant: 'danger' },
}

export default function PatientAppointments() {
  const [showModal, setShowModal]   = useState(false)
  const [filter, setFilter]         = useState<'all' | 'upcoming' | 'past'>('all')
  const [cancelling, setCancelling] = useState<number | null>(null)
  const [booking, setBooking]       = useState(false)
  const [form, setForm]             = useState({ type: 'lab', slot_datetime: '', notes: '', address: '' })

  const url = `/patient/appointments?per_page=100${filter === 'upcoming' ? '&status=pending,confirmed' : filter === 'past' ? '&status=completed,cancelled,collected' : ''}`
  const { data, loading, refetch } = useApi<ApptPage>(url, [filter])

  const now        = new Date()
  const allAppts   = data?.data ?? []

  const bookedSlots = useMemo(() => {
    // Group appointments by date with their hours
    const slotsMap = new Map<string, string[]>()
    allAppts
      .filter(a => ['pending','confirmed'].includes(a.status))
      .forEach(a => {
        const d = new Date(a.slot_datetime)
        const dateKey = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
        const timeStr = `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`
        if (!slotsMap.has(dateKey)) {
          slotsMap.set(dateKey, [])
        }
        slotsMap.get(dateKey)!.push(timeStr)
      })
    return Array.from(slotsMap.entries()).map(([date, hours]) => ({ date, hours }))
  }, [allAppts])
  const filtered   = filter === 'upcoming'
    ? allAppts.filter(a => new Date(a.slot_datetime) >= now)
    : filter === 'past'
      ? allAppts.filter(a => new Date(a.slot_datetime) < now)
      : allAppts

  const cancel = useCallback(async (id: number) => {
    setCancelling(id)
    try {
      await apiClient.post(`/patient/appointments/${id}/cancel`)
      toast.success('Rendez-vous annulé')
      refetch()
    } catch { /* interceptor */ } finally { setCancelling(null) }
  }, [refetch])

  const book = useCallback(async () => {
    if (!form.slot_datetime) { toast.error('Choisissez un créneau'); return }
    if (form.type === 'home' && !form.address.trim()) { toast.error('Veuillez entrer une adresse'); return }
    setBooking(true)
    try {
      await apiClient.post('/patient/appointments', form)
      toast.success('Rendez-vous pris avec succès')
      setShowModal(false)
      setForm({ type: 'lab', slot_datetime: '', notes: '', address: '' })
      refetch()
    } catch { /* interceptor */ } finally { setBooking(false) }
  }, [form, refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Mes rendez-vous</h1>
          <p className="text-gray-500 mt-1">Gérez vos prises en charge et prélèvements</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="flex items-center gap-2">
          <Plus size={16} /> Nouveau RDV
        </Button>
      </div>

      <div className="flex gap-2">
        {(['all', 'upcoming', 'past'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${filter === f ? 'bg-navy text-white' : 'bg-white text-navy-400 border border-warm-300 hover:border-teal-300'}`}>
            {f === 'all' ? 'Tous' : f === 'upcoming' ? 'À venir' : 'Passés'}
          </button>
        ))}
      </div>

      {loading && <div className="flex justify-center py-12"><Loader size={40} /></div>}

      <div className="space-y-4">
        {!loading && filtered.map((apt, i) => {
          const sm = statusMap[apt.status] ?? { label: apt.status, variant: 'warning' as const }
          const tests = apt.order?.items?.map(it => it.item_name) ?? []
          return (
            <motion.div key={apt.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-2xl flex-shrink-0 ${apt.status === 'ready' ? 'bg-green-50' : 'bg-teal-50'}`}>
                        <Calendar size={22} className={apt.status === 'ready' ? 'text-green-600' : 'text-teal-600'} />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">
                          {new Date(apt.slot_datetime).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
                          <span className="flex items-center gap-1"><Clock size={13} /> {new Date(apt.slot_datetime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                          <span className="flex items-center gap-1"><MapPin size={13} /> {apt.type === 'home' ? apt.address ?? 'À domicile' : 'Au laboratoire'}</span>
                        </div>
                        {tests.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {tests.map((t, j) => <span key={j} className="px-2.5 py-1 bg-warm-200 rounded-lg text-xs font-medium text-navy-600">{t}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3 flex-shrink-0">
                      <Badge variant={sm.variant}>{sm.label}</Badge>
                      {['pending', 'confirmed'].includes(apt.status) && (
                        cancelling === apt.id
                          ? <Loader size={20} />
                          : <button onClick={() => cancel(apt.id)} className="text-xs text-red-500 hover:underline flex items-center gap-1"><X size={12} /> Annuler</button>
                      )}
                      {apt.status === 'ready' && (
                        <span className="flex items-center gap-1 text-xs text-green-600"><CheckCircle2 size={12} /> Résultats disponibles</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
        {!loading && filtered.length === 0 && (
          <Card><CardContent className="py-16 text-center">
            <AlertCircle size={36} className="text-navy-300 mx-auto mb-3" />
            <p className="text-navy-400">Aucun rendez-vous.</p>
            <Button className="mt-4" onClick={() => setShowModal(true)}>Prendre un rendez-vous</Button>
          </CardContent></Card>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] flex flex-col max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-8 py-6 bg-gradient-to-br from-slate-800 via-slate-900 to-teal-900 flex-shrink-0">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-teal-500/30 rounded-xl border border-white/20">
                    <Calendar size={20} className="text-teal-300" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Nouveau rendez-vous</h2>
                    <p className="text-sm text-slate-400">Sélectionnez votre créneau préféré</p>
                  </div>
                </div>
                <button onClick={() => setShowModal(false)} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/10">
                  <X size={20} className="text-white" />
                </button>
              </div>

              {/* Body */}
              <div className="p-8 space-y-5 overflow-y-auto bg-slate-50/50">
                {/* Type */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Type de rendez-vous</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[{v:'lab',label:'Au laboratoire',icon:'🏥',desc:'Venir au labo'},{v:'home',label:'À domicile',icon:'🏠',desc:'À partir de 80 MAD'}].map(opt => (
                      <button
                        key={opt.v} type="button"
                        onClick={() => setForm(f => ({ ...f, type: opt.v }))}
                        className={`group flex flex-col items-start p-4 rounded-xl border-2 transition-all duration-200
                          ${form.type === opt.v
                            ? 'border-teal-500 bg-gradient-to-br from-teal-50 to-teal-100/50 shadow-md'
                            : 'border-slate-200 bg-white hover:border-teal-300 hover:shadow-sm'}`}
                      >
                        <span className="text-2xl mb-2">{opt.icon}</span>
                        <span className={`font-semibold text-sm ${form.type === opt.v ? 'text-teal-900' : 'text-slate-700'}`}>{opt.label}</span>
                        <span className={`text-xs mt-1 ${form.type === opt.v ? 'text-teal-600' : 'text-slate-500'}`}>{opt.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Address if home */}
                {form.type === 'home' && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Adresse de prélèvement <span className="text-rose-500">*</span></label>
                    <input
                      value={form.address}
                      onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                      placeholder="12 Rue Hassan II, Casablanca"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white"
                    />
                  </motion.div>
                )}

                {/* Date + Time */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <DateTimePicker
                    label="Date et heure"
                    value={form.slot_datetime}
                    onChange={iso => setForm(f => ({ ...f, slot_datetime: iso }))}
                    disabledSlots={bookedSlots}
                    required
                  />
                </div>

                {/* Notes */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Notes / Analyses prescrites</label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                    placeholder="Ex: NFS, Glycémie, TSH..."
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none text-sm resize-none bg-slate-50"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <Button variant="secondary" className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium" onClick={() => setShowModal(false)}>Annuler</Button>
                  <Button className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold shadow-lg shadow-teal-500/25" disabled={booking} onClick={book}>
                    {booking ? <Loader size={20} /> : <CheckCircle2 size={18} />}
                    {booking ? 'Confirmation…' : 'Confirmer le rendez-vous'}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
