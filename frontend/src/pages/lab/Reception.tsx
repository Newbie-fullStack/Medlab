import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, Clock, Home, FlaskConical, RefreshCw } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import DatePicker from '@/components/ui/DatePicker'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/api/client'
import toast from 'react-hot-toast'

interface AppointmentItem { item_name: string }
interface AppointmentOrder { items?: AppointmentItem[] }
interface AppointmentUser { name: string; email: string }
interface AppointmentPatient { user: AppointmentUser }
interface Appointment {
  id: number
  type: 'lab' | 'home'
  slot_datetime: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'collected'
  address?: string
  notes?: string
  patient?: AppointmentPatient
  order?: AppointmentOrder
}
interface AppointmentPage { data: Appointment[]; total: number; last_page: number }

const statusMap: Record<string, { label: string; variant: 'warning' | 'info' | 'success' | 'danger' }> = {
  pending:   { label: 'En attente', variant: 'warning' },
  confirmed: { label: 'Confirmé',   variant: 'success' },
  cancelled: { label: 'Annulé',     variant: 'danger'  },
  collected: { label: 'Collecté',   variant: 'info'    },
}

export default function LabReception() {
  const [page, setPage]         = useState(1)
  const [filter, setFilter]     = useState<'pending' | 'confirmed' | ''>('')
  const [date, setDate]         = useState(new Date().toISOString().split('T')[0])
  const [loadingId, setLoadingId] = useState<number | null>(null)

  const params = new URLSearchParams({ per_page: '15', page: String(page) })
  if (filter) params.set('status', filter)
  if (date)   params.set('date', date)

  const { data: apptPage, loading, refetch } = useApi<AppointmentPage>(`/lab/appointments?${params}`)

  const appointments = apptPage?.data ?? []
  const totalPages   = apptPage?.last_page ?? 1

  const handleConfirm = useCallback(async (id: number) => {
    setLoadingId(id)
    try {
      await apiClient.post(`/lab/appointments/${id}/confirm`)
      toast.success('Rendez-vous confirmé — email envoyé au patient')
      refetch()
    } catch { /* interceptor */ } finally { setLoadingId(null) }
  }, [refetch])

  const handleCancel = useCallback(async (id: number) => {
    setLoadingId(id)
    try {
      await apiClient.post(`/lab/appointments/${id}/cancel-lab`, { reason: 'Annulé par le laboratoire' })
      toast.success('Rendez-vous annulé — email envoyé au patient')
      refetch()
    } catch { /* interceptor */ } finally { setLoadingId(null) }
  }, [refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Réception — Rendez-vous</h1>
        <p className="text-gray-500 mt-1">Confirmer ou annuler les demandes de rendez-vous patients</p>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3 items-center">
            <DatePicker
              value={date}
              onChange={v => { setDate(v); setPage(1) }}
              placeholder="Filtrer par date"
            />
            <div className="flex gap-2">
              {(['', 'pending', 'confirmed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => { setFilter(f); setPage(1) }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    filter === f ? 'bg-navy text-white' : 'bg-warm-100 text-gray-600 hover:bg-warm-200'
                  }`}
                >
                  {f === '' ? 'Tous' : f === 'pending' ? 'En attente' : 'Confirmés'}
                </button>
              ))}
            </div>
            <button onClick={refetch} className="ml-auto p-2 rounded-xl bg-warm-100 hover:bg-warm-200 transition-colors">
              <RefreshCw size={16} className={loading ? 'animate-spin text-teal-600' : 'text-gray-500'} />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Liste */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock size={18} />
            Rendez-vous ({apptPage?.total ?? 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="flex justify-center py-12">
              <Loader size={40} />
            </div>
          )}

          {!loading && appointments.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <CheckCircle2 size={48} className="mx-auto mb-3 opacity-30" />
              <p>Aucun rendez-vous pour cette sélection</p>
            </div>
          )}

          {!loading && appointments.length > 0 && (
            <div className="divide-y divide-warm-200">
              {appointments.map((appt, i) => {
                const patName = appt.patient?.user?.name ?? '—'
                const tests   = appt.order?.items?.map(it => it.item_name).join(', ') ?? '—'
                const dt      = new Date(appt.slot_datetime)
                const sm      = statusMap[appt.status]
                const isLoading = loadingId === appt.id

                return (
                  <motion.div
                    key={appt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-2.5 rounded-xl mt-0.5 ${appt.type === 'home' ? 'bg-blue-50' : 'bg-teal-50'}`}>
                        {appt.type === 'home'
                          ? <Home size={18} className="text-blue-600" />
                          : <FlaskConical size={18} className="text-teal-600" />
                        }
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-navy">{patName}</p>
                          <Badge variant={sm.variant}>{sm.label}</Badge>
                          {appt.type === 'home' && <Badge variant="info">Domicile</Badge>}
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">
                          {dt.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                          {' à '}
                          {dt.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        {tests !== '—' && <p className="text-xs text-gray-400 mt-0.5">🔬 {tests}</p>}
                        {appt.address && <p className="text-xs text-gray-400 mt-0.5">📍 {appt.address}</p>}
                        {appt.notes   && <p className="text-xs text-gray-400 mt-0.5 italic">📝 {appt.notes}</p>}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 shrink-0">
                      {appt.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleConfirm(appt.id)}
                            disabled={isLoading}
                            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white"
                          >
                            {isLoading
                              ? <Loader size={20} />
                              : <CheckCircle2 size={14} />
                            }
                            Confirmer
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleCancel(appt.id)}
                            disabled={isLoading}
                            className="flex items-center gap-1.5 text-red-600 border-red-200 hover:bg-red-50"
                          >
                            {isLoading
                              ? <Loader size={20} />
                              : <XCircle size={14} />
                            }
                            Annuler
                          </Button>
                        </>
                      )}
                      {appt.status === 'confirmed' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => handleCancel(appt.id)}
                          disabled={isLoading}
                          className="flex items-center gap-1.5 text-red-600 border-red-200 hover:bg-red-50"
                        >
                          {isLoading ? <Loader size={20} /> : <XCircle size={14} />}
                          Annuler
                        </Button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Précédent</Button>
              <span className="text-sm text-gray-500 self-center">Page {page} / {totalPages}</span>
              <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Suivant</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
