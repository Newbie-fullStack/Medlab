import { motion } from 'framer-motion'
import { Users, FileText, Clock, CheckCircle2, Calendar, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Link } from 'react-router-dom'
import { useApi } from '@/hooks/useApi'

interface DoctorDashData {
  total_patients: number
  orders_this_month: number
  pending_results: number
  recent_orders: Array<{
    id: number
    order_number: string
    status: string
    created_at: string
    patient?: { user?: { name: string } }
    items?: Array<{ item_name: string }>
  }>
}

export default function DoctorDashboard() {
  const { data } = useApi<DoctorDashData>('/doctor/dashboard')

  const stats = [
    { title: 'Patients actifs',       value: String(data?.total_patients    ?? '—'), icon: Users,        color: 'text-teal-600',  bg: 'bg-teal-50',  trend: '' },
    { title: 'Ordonnances ce mois',   value: String(data?.orders_this_month ?? '—'), icon: FileText,     color: 'text-blue-600',  bg: 'bg-blue-50',  trend: '' },
    { title: 'Résultats en attente',  value: String(data?.pending_results   ?? '—'), icon: Clock,        color: 'text-amber-600', bg: 'bg-amber-50', trend: '' },
    { title: 'Résultats traités',     value: '—',                                    icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50', trend: '' },
  ]

  const recentOrders = data?.recent_orders ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Tableau de bord Médecin</h1>
        <p className="text-gray-500 mt-1">Bonjour Dr. — voici votre activité du jour</p>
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
                    {s.trend && <p className="text-xs text-teal-600 mt-1">{s.trend}</p>}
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
            <CardTitle>Résultats récents</CardTitle>
            <Link to="/doctor/patients" className="text-xs text-teal-600 hover:underline flex items-center gap-1">Voir tout <ArrowRight size={12} /></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrders.length === 0 && <p className="text-sm text-gray-400 text-center py-4">Aucune ordonnance récente</p>}
            {recentOrders.map((o, i) => {
              const patName = o.patient?.user?.name ?? 'Patient'
              return (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {patName.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-navy text-sm">{patName}</p>
                      <p className="text-xs text-gray-500">{o.items?.map(it => it.item_name).join(', ') ?? '—'} · {new Date(o.created_at).toLocaleDateString('fr-FR')}</p>
                    </div>
                  </div>
                  <Badge variant={o.status === 'completed' ? 'success' : 'warning'}>
                    {o.status === 'completed' ? 'Prêts' : 'En cours'}
                  </Badge>
                </div>
              )
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Accès rapides</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: 'Nouvelle ordonnance', icon: FileText, to: '/doctor/prescriptions', color: 'bg-teal-50 text-teal-700 hover:bg-teal-100' },
              { label: 'Mes patients', icon: Users, to: '/doctor/patients', color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
              { label: 'Agenda', icon: Calendar, to: '/doctor/prescriptions', color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
              { label: 'Résultats en attente', icon: Clock, to: '/doctor/patients', color: 'bg-amber-50 text-amber-700 hover:bg-amber-100' },
            ].map((a, i) => (
              <Link key={i} to={a.to} className={`p-4 rounded-2xl flex items-center gap-3 font-medium text-sm transition-colors ${a.color}`}>
                <a.icon size={18} />
                {a.label}
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
