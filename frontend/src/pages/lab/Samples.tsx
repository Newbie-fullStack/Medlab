import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, Search, CheckCircle2, Clock, AlertTriangle, RefreshCw } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApi } from '@/hooks/useApi'

interface Sample {
  id: number
  barcode: string
  status: string
  created_at: string
  order?: {
    is_urgent?: boolean
    patient?: { user?: { name: string } }
    items?: Array<{ item_name: string }>
  }
  technician?: { name: string }
}
interface SamplePage { data: Sample[]; total: number }

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'info' | 'danger'; icon: React.ElementType }> = {
  received:   { label: 'Reçu',          variant: 'info',    icon: FlaskConical },
  processing: { label: 'En traitement', variant: 'warning', icon: Clock },
  completed:  { label: 'Terminé',       variant: 'success', icon: CheckCircle2 },
  rejected:   { label: 'Rejeté',        variant: 'danger',  icon: AlertTriangle },
}

export default function LabSamples() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')

  const url = `/lab/samples?per_page=30${filter !== 'all' ? `&status=${filter}` : ''}${search ? `&search=${encodeURIComponent(search)}` : ''}`
  const { data, loading, refetch } = useApi<SamplePage>(url, [filter, search])

  const samples = data?.data ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Gestion des échantillons</h1>
          <p className="text-gray-500 mt-1">{data ? `${data.total} échantillon(s)` : '…'}</p>
        </div>
        <Button variant="outline" onClick={refetch} className="flex items-center gap-2">
          <RefreshCw size={15} /> Actualiser
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Code-barre ou patient…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'received', 'processing', 'completed', 'rejected'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all capitalize ${filter === f ? 'bg-navy text-white' : 'bg-white border border-warm-300 text-navy-400 hover:border-teal-300'}`}>
              {f === 'all' ? 'Tous' : statusMap[f]?.label ?? f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-warm-300 overflow-hidden shadow-sm">
        <div className="grid grid-cols-6 px-6 py-3 bg-warm-100 border-b border-warm-300 text-xs font-semibold text-navy-400 uppercase tracking-wide">
          <span>Code-barre</span><span className="col-span-2">Patient</span><span>Reçu à</span><span>Statut</span><span>Technicien</span>
        </div>

        {loading && (
          <div className="flex justify-center py-12"><Loader size={40} /></div>
        )}

        {!loading && samples.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-10">Aucun échantillon trouvé.</p>
        )}

        {!loading && samples.map((s, i) => {
          const isUrgent  = s.order?.is_urgent
          const sm        = isUrgent ? { label: 'Urgent', variant: 'danger' as const, icon: AlertTriangle }
                           : (statusMap[s.status] ?? { label: s.status, variant: 'info' as const, icon: FlaskConical })
          const patName   = s.order?.patient?.user?.name ?? 'Patient'
          const tests     = s.order?.items?.map(it => it.item_name) ?? []
          const receivedAt = new Date(s.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
          return (
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
              className="grid grid-cols-6 px-6 py-4 border-b border-warm-200 last:border-0 hover:bg-warm-50 transition-colors items-center">
              <span className="font-mono text-xs text-navy-400">{s.barcode ?? `#${s.id}`}</span>
              <div className="col-span-2">
                <p className="font-medium text-navy text-sm">{patName}</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {tests.map((t, j) => <span key={j} className="px-1.5 py-0.5 bg-warm-200 rounded text-xs text-navy-600">{t}</span>)}
                </div>
              </div>
              <span className="text-sm text-navy-400">{receivedAt}</span>
              <Badge variant={sm.variant} className="w-fit flex items-center gap-1">
                <sm.icon size={11} /> {sm.label}
              </Badge>
              <span className="text-sm text-navy-400">{s.technician?.name ?? '—'}</span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
