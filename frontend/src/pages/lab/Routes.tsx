import { motion } from 'framer-motion'
import { MapPin, Clock, User } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'

interface RouteVisit {
  id: number
  status: string
  scheduled_at: string
  address?: string
  appointment?: {
    notes?: string
    order?: {
      items?: Array<{ item_name: string }>
      patient?: { user?: { name: string } }
    }
  }
}
interface RouteData {
  id: number
  route_number: string
  zone?: string
  status: string
  technician?: { name: string }
  visits: RouteVisit[]
}
interface RoutePage { data: RouteData[]; total: number }

const visitStatusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'info' }> = {
  completed:   { label: 'Effectué', variant: 'success' },
  in_progress: { label: 'En cours', variant: 'warning' },
  pending:     { label: 'À faire',  variant: 'info' },
  confirmed:   { label: 'À faire',  variant: 'info' },
}

export default function LabRoutes() {
  const { data, loading } = useApi<RoutePage>('/lab/routes?per_page=10')
  const routes = data?.data ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Tournées à domicile</h1>
        <p className="text-gray-500 mt-1">{data ? `${data.total} tournée(s) planifiée(s) aujourd'hui` : '…'}</p>
      </div>

      {loading && <div className="flex justify-center py-12"><Loader size={40} /></div>}

      {!loading && routes.length === 0 && (
        <Card><CardContent className="py-16 text-center">
          <MapPin size={36} className="text-navy-300 mx-auto mb-3" />
          <p className="text-navy-400">Aucune tournée planifiée pour aujourd'hui.</p>
        </CardContent></Card>
      )}

      <div className="space-y-6">
        {routes.map((route, ri) => {
          const done  = route.visits.filter(v => v.status === 'completed').length
          const total = route.visits.length
          const pct   = total > 0 ? Math.round((done / total) * 100) : 0
          return (
            <motion.div key={route.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ri * 0.1 }}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-base flex items-center gap-2">
                        <MapPin size={16} className="text-teal-600" /> {route.zone ?? 'Zone non définie'}
                      </CardTitle>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <User size={12} /> {route.technician?.name ?? '—'} · {route.route_number}
                      </p>
                    </div>
                    <div className="text-right text-xs text-navy-400">
                      <p>{done}/{total} visites</p>
                      <p className="text-teal-600 font-semibold">{pct}%</p>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-warm-200 mt-3 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-teal-400 to-navy rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  {route.visits.map((v, vi) => {
                    const sm       = visitStatusMap[v.status] ?? { label: v.status, variant: 'info' as const }
                    const patName  = v.appointment?.order?.patient?.user?.name ?? 'Patient'
                    const tests    = v.appointment?.order?.items?.map(it => it.item_name).join(', ') ?? v.appointment?.notes ?? '—'
                    const timeStr  = v.scheduled_at ? new Date(v.scheduled_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—'
                    return (
                      <div key={v.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-warm-200 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-navy">{vi + 1}</span>
                          </div>
                          <div>
                            <p className="font-medium text-navy text-sm">{patName}</p>
                            <p className="text-xs text-gray-500">{v.address ?? '—'}</p>
                            <p className="text-xs text-teal-600 mt-0.5">{tests}</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 flex items-center gap-3">
                          <p className="text-xs text-navy-400 flex items-center gap-1"><Clock size={11} /> {timeStr}</p>
                          <Badge variant={sm.variant}>{sm.label}</Badge>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
