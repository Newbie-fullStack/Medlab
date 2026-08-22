import { motion } from 'framer-motion'
import { Users, FlaskConical, Receipt, TrendingUp, ArrowRight, Settings } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Link } from 'react-router-dom'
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

interface PaginatedUsers {
  data: Array<{ id: number; name: string; roles: Array<{ name: string }>; created_at: string; is_verified: boolean }>
}

const roleColor: Record<string, string> = {
  patient: 'bg-teal-100 text-teal-700',
  doctor: 'bg-blue-100 text-blue-700',
  technician: 'bg-violet-100 text-violet-700',
  biologist: 'bg-indigo-100 text-indigo-700',
  admin: 'bg-red-100 text-red-700',
  super_admin: 'bg-red-100 text-red-700',
}

export default function AdminDashboard() {
  const { data: kpis } = useApi<KpiData>('/admin/analytics/kpis')
  const { data: usersPage } = useApi<PaginatedUsers>('/admin/users?per_page=5')

  const stats = [
    { title: 'Patients inscrits', value: kpis ? kpis.total_patients.toLocaleString('fr-FR') : '—', icon: Users, color: 'text-teal-600', bg: 'bg-teal-50', trend: kpis ? `+${kpis.new_patients} ce mois` : '' },
    { title: 'Analyses actives', value: kpis ? kpis.total_tests.toLocaleString('fr-FR') : '—', icon: FlaskConical, color: 'text-blue-600', bg: 'bg-blue-50', trend: '' },
    { title: 'Chiffre d\'affaires', value: kpis ? `${kpis.revenue_period.toLocaleString('fr-FR')} MAD` : '—', icon: Receipt, color: 'text-green-600', bg: 'bg-green-50', trend: '30 derniers jours' },
    { title: 'Utilisateurs actifs', value: kpis ? kpis.active_users.toLocaleString('fr-FR') : '—', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50', trend: '' },
  ]

  const recentUsers = usersPage?.data ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Tableau de bord Admin</h1>
        <p className="text-gray-500 mt-1">Vue d’ensemble de la plateforme MedLab Maroc</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{s.title}</p>
                    <p className="text-2xl font-display font-bold text-navy mt-1">{s.value}</p>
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
            <CardTitle>Nouveaux utilisateurs</CardTitle>
            <Link to="/admin/users" className="text-xs text-teal-600 hover:underline flex items-center gap-1">Gérer <ArrowRight size={12} /></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentUsers.map((u, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-warm-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white text-xs font-bold">
                    {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-medium text-navy text-sm">{u.name}</p>
                    <p className="text-xs text-gray-500">{new Date(u.created_at).toLocaleDateString('fr-FR')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${roleColor[u.roles[0]?.name ?? '']}`}>{u.roles[0]?.name ?? '—'}</span>
                  <Badge variant={u.is_verified ? 'success' : 'warning'}>{u.is_verified ? 'Actif' : 'En attente'}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Actions d’administration</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: 'Gérer les utilisateurs', to: '/admin/users', icon: Users, color: 'bg-teal-50 text-teal-700 hover:bg-teal-100' },
              { label: 'Catalogue d’analyses', to: '/admin/tests', icon: FlaskConical, color: 'bg-blue-50 text-blue-700 hover:bg-blue-100' },
              { label: 'Rapports & Analytiques', to: '/admin/analytics', icon: TrendingUp, color: 'bg-violet-50 text-violet-700 hover:bg-violet-100' },
              { label: 'Paramètres système', to: '/admin/settings', icon: Settings, color: 'bg-gray-50 text-gray-700 hover:bg-gray-100' },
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
