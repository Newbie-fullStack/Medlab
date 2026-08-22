import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Users, FlaskConical, Receipt, Clock } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useApi } from '@/hooks/useApi'

interface KpiData {
  total_patients: number
  new_patients: number
  total_appointments: number
  pending_appointments: number
  total_revenue: number
  revenue_period: number
  total_tests: number
  active_users: number
}
interface VolumeDay { date: string; count: number }
interface DemoData { gender?: Record<string, number>; age_groups?: Record<string, number> }

export default function AdminAnalytics() {
  const [days, setDays] = useState(30)
  const { data: kpis, loading } = useApi<KpiData>(`/admin/analytics/kpis?days=${days}`, [days])
  const { data: volume } = useApi<VolumeDay[]>(`/admin/analytics/volume?days=${days}`, [days])
  const { data: demo }   = useApi<DemoData>('/admin/analytics/demographics')

  const fmt = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)

  const kpiCards = [
    { label: 'Nouveaux patients',    value: kpis?.new_patients ?? 0,     prev: 0, icon: Users,       color: 'text-teal-600',  bg: 'bg-teal-50' },
    { label: 'Analyses actives',     value: kpis?.total_tests ?? 0,      prev: 0, icon: FlaskConical, color: 'text-blue-600',  bg: 'bg-blue-50' },
    { label: 'CA (MAD)',             value: kpis?.revenue_period ?? 0,   prev: 0, icon: Receipt,      color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'RDV en attente',       value: kpis?.pending_appointments ?? 0, prev: 0, icon: Clock,   color: 'text-amber-600', bg: 'bg-amber-50' },
  ]

  const volumeTotal = (volume ?? []).reduce((s, d) => s + d.count, 0)
  const genderEntries = Object.entries(demo?.gender ?? {})
  const ageEntries    = Object.entries(demo?.age_groups ?? {})

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Analytiques</h1>
          <p className="text-gray-500 mt-1">Performance de la plateforme</p>
        </div>
        <div className="flex gap-2">
          {[7, 30, 90].map(d => (
            <button key={d} onClick={() => setDays(d)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${days === d ? 'bg-navy text-white' : 'bg-white border border-warm-300 text-navy-400 hover:border-teal-300'}`}>
              {d}j
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="flex justify-center py-8"><Loader size={40} /></div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((k, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-3 rounded-xl ${k.bg}`}><k.icon size={20} className={k.color} /></div>
                  <TrendingUp size={13} className="text-green-500" />
                </div>
                <p className="text-2xl font-display font-bold text-navy">{fmt(k.value)}</p>
                <p className="text-xs text-gray-500 mt-1">{k.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Volume d'activité ({days} derniers jours)</CardTitle></CardHeader>
          <CardContent>
            {(volume ?? []).length === 0
              ? <p className="text-sm text-gray-400 text-center py-6">Aucune donnée</p>
              : <div className="space-y-2">
                  {(volume ?? []).slice(-7).map((d, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-xs text-navy-400 w-20 flex-shrink-0">{new Date(d.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}</span>
                      <div className="flex-1 h-2 rounded-full bg-warm-200 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-teal-400 to-navy"
                          style={{ width: volumeTotal > 0 ? `${(d.count / Math.max(...(volume ?? []).map(v => v.count))) * 100}%` : '0%' }} />
                      </div>
                      <span className="text-xs font-medium text-navy w-8 text-right">{d.count}</span>
                    </div>
                  ))}
                </div>
            }
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Démographie patients</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            {genderEntries.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-navy-400 uppercase mb-2">Genre</p>
                <div className="space-y-2">
                  {genderEntries.map(([g, n], i) => {
                    const total = genderEntries.reduce((s, [, v]) => s + v, 0)
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs text-navy w-16 capitalize">{g === 'male' ? 'Hommes' : g === 'female' ? 'Femmes' : g}</span>
                        <div className="flex-1 h-2 rounded-full bg-warm-200 overflow-hidden">
                          <div className="h-full rounded-full bg-teal-500" style={{ width: `${total > 0 ? (n / total) * 100 : 0}%` }} />
                        </div>
                        <span className="text-xs text-navy-400">{n}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
            {ageEntries.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-navy-400 uppercase mb-2">Tranches d'âge</p>
                <div className="space-y-2">
                  {ageEntries.map(([group, n], i) => {
                    const total = ageEntries.reduce((s, [, v]) => s + v, 0)
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs text-navy w-16">{group}</span>
                        <div className="flex-1 h-2 rounded-full bg-warm-200 overflow-hidden">
                          <div className="h-full rounded-full bg-blue-400" style={{ width: `${total > 0 ? (n / total) * 100 : 0}%` }} />
                        </div>
                        <span className="text-xs text-navy-400">{n}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
            {genderEntries.length === 0 && ageEntries.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-6">Aucune donnée démographique</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
