import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, X, CheckCircle2 } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface Order {
  id: number
  order_number: string
  status: string
  clinical_notes?: string
  created_at: string
  patient?: { user?: { name: string } }
  items?: Array<{ item_name: string }>
}
interface OrderPage { data: Order[]; total: number }

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'info' }> = {
  completed:  { label: 'Terminé',    variant: 'success' },
  pending:    { label: 'En attente', variant: 'warning' },
  processing: { label: 'En cours',   variant: 'info' },
  draft:      { label: 'Brouillon',  variant: 'warning' },
}

export default function DoctorPrescriptions() {
  const [search, setSearch]   = useState('')
  const [showNew, setShowNew] = useState(false)
  const [saving, setSaving]   = useState(false)
  const [form, setForm]       = useState({ patient_id: '', notes: '', tests: '' })

  const url = `/doctor/orders?per_page=20${search ? `&search=${encodeURIComponent(search)}` : ''}`
  const { data, loading, refetch } = useApi<OrderPage>(url, [search])

  const orders = data?.data ?? []

  const handleSave = useCallback(async () => {
    if (!form.tests.trim()) { toast.error('Ajoutez au moins une analyse'); return }
    setSaving(true)
    try {
      await apiClient.post('/doctor/orders', {
        patient_id:    form.patient_id || undefined,
        clinical_notes: form.notes,
        items: form.tests.split(',').map(t => ({ item_name: t.trim() })).filter(t => t.item_name),
      })
      toast.success('Ordonnance créée et envoyée au laboratoire')
      setShowNew(false)
      setForm({ patient_id: '', notes: '', tests: '' })
      refetch()
    } catch { /* interceptor */ } finally { setSaving(false) }
  }, [form, refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Prescriptions</h1>
          <p className="text-gray-500 mt-1">{data ? `${data.total} ordonnance(s)` : '…'}</p>
        </div>
        <Button onClick={() => setShowNew(true)} className="flex items-center gap-2">
          <Plus size={16} /> Nouvelle ordonnance
        </Button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un patient ou une ordonnance…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
      </div>

      {loading && <div className="flex justify-center py-12"><Loader size={40} /></div>}

      <div className="space-y-3">
        {!loading && orders.map((o, i) => {
          const patName = o.patient?.user?.name ?? 'Patient'
          const sm      = statusMap[o.status] ?? { label: o.status, variant: 'warning' as const }
          return (
            <motion.div key={o.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {patName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-navy text-sm">{patName}</p>
                          <span className="text-xs text-navy-400">{o.order_number}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">{new Date(o.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</p>
                        {o.items && o.items.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {o.items.map((it, j) => <span key={j} className="px-2 py-0.5 bg-warm-200 rounded text-xs text-navy-600">{it.item_name}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                    <Badge variant={sm.variant}>{sm.label}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
        {!loading && orders.length === 0 && (
          <Card><CardContent className="py-12 text-center">
            <CheckCircle2 size={32} className="text-navy-300 mx-auto mb-3" />
            <p className="text-navy-400 text-sm">Aucune ordonnance trouvée.</p>
          </CardContent></Card>
        )}
      </div>

      {showNew && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold text-navy">Nouvelle ordonnance</h2>
              <button onClick={() => setShowNew(false)} className="p-2 rounded-xl hover:bg-warm-200"><X size={18} className="text-navy-400" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Analyses prescrites <span className="text-red-500">*</span></label>
                <textarea rows={4} value={form.tests} onChange={e => setForm(f => ({ ...f, tests: e.target.value }))}
                  placeholder="NFS, Glycémie, TSH… (séparés par des virgules)"
                  className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 outline-none text-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-navy mb-1.5">Notes cliniques</label>
                <textarea rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="Indication clinique…"
                  className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 outline-none text-sm resize-none" />
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setShowNew(false)}>Annuler</Button>
                <Button className="flex-1" disabled={saving} onClick={handleSave}>
                  {saving ? <Loader size={18} /> : null}Créer l'ordonnance
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
