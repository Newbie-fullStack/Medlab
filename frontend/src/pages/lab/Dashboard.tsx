import { motion } from 'framer-motion'
import { FlaskConical, Clock, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Link } from 'react-router-dom'
import { useApi } from '@/hooks/useApi'

interface SamplePage {
  total: number
  data: Array<{
    id: number
    barcode: string
    status: string
    created_at: string
    order?: {
      patient?: { user?: { name: string } }
      items?: Array<{ item_name: string }>
      is_urgent?: boolean
    }
  }>
}

export default function LabDashboard() {
  const { data: samplesPage } = useApi<SamplePage>('/lab/samples?per_page=5&date=' + new Date().toISOString().split('T')[0])

  const allSamples  = samplesPage?.data ?? []
  const todayTotal  = samplesPage?.total ?? 0
  const processing  = allSamples.filter(s => s.status === 'received').length
  const validated   = allSamples.filter(s => s.status === 'completed').length
  const rejected    = allSamples.filter(s => s.status === 'rejected').length

  const stats = [
    { title: 'Échantillons du jour', value: String(todayTotal), icon: FlaskConical,  color: 'text-teal-600',  bg: 'bg-teal-50' },
    { title: 'En traitement',        value: String(processing),  icon: Clock,          color: 'text-amber-600', bg: 'bg-amber-50' },
    { title: 'Validés aujourd’hui',  value: String(validated),   icon: CheckCircle2,  color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Rejets',               value: String(rejected),    icon: AlertTriangle,  color: 'text-red-500',   bg: 'bg-red-50' },
  ]

  const pending = allSamples.filter(s => s.status === 'received').slice(0, 4)

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Tableau de bord Laboratoire</h1>
        <p className="text-gray-500 mt-1">Activité en temps réel — {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{s.title}</p>
                    <p className="text-3xl font-display font-bold text-navy mt-1">{s.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${s.bg}`}>
                    <s.icon size={22} className={s.color} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Échantillons en attente</CardTitle>
            <Link to="/lab/samples" className="text-xs text-teal-600 hover:underline flex items-center gap-1">Tout voir <ArrowRight size={12} /></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {pending.length === 0 && <p className="text-sm text-gray-400 text-center py-4">Aucun échantillon en attente</p>}
            {pending.map((e, i) => {
              const patName = e.order?.patient?.user?.name ?? 'Patient'
              const tests   = e.order?.items?.map(it => it.item_name).join(', ') ?? '—'
              return (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-100 transition-colors">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-navy text-sm">{patName}</p>
                      {e.order?.is_urgent && <Badge variant="danger">Urgent</Badge>}
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{tests} · Reçu le {new Date(e.created_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <span className="text-xs text-gray-400 font-mono">{e.barcode ?? `#${e.id}`}</span>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Accès rapides</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: 'Réception RDV', to: '/lab/reception', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
              { label: 'Gérer les échantillons', to: '/lab/samples', color: 'bg-teal-50 text-teal-700 hover:bg-teal-100' },
              { label: 'Valider résultats', to: '/lab/validation', color: 'bg-green-50 text-green-700 hover:bg-green-100' },
              { label: 'Tournées domicile', to: '/lab/routes', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
            ].map((a, i) => (
              <Link key={i} to={a.to} className={`p-4 rounded-2xl flex items-center gap-2 font-medium text-sm transition-colors ${a.color}`}>
                {a.label}
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
