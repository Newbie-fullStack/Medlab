import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Search, Filter, User, Calendar, Eye, Edit, Trash2, Plus, Key } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface AuditLog {
  id: number
  user?: { name: string; email: string }
  action: 'create' | 'update' | 'delete' | 'view' | 'login' | 'logout'
  entity_type: string
  entity_id?: number
  old_values?: Record<string, any>
  new_values?: Record<string, any>
  ip_address: string
  user_agent: string
  created_at: string
}

const actionConfig = {
  create: { label: 'Création', color: 'bg-green-100 text-green-700', icon: Plus },
  update: { label: 'Modification', color: 'bg-blue-100 text-blue-700', icon: Edit },
  delete: { label: 'Suppression', color: 'bg-red-100 text-red-700', icon: Trash2 },
  view: { label: 'Consultation', color: 'bg-slate-100 text-slate-700', icon: Eye },
  login: { label: 'Connexion', color: 'bg-teal-100 text-teal-700', icon: Key },
  logout: { label: 'Déconnexion', color: 'bg-gray-100 text-gray-700', icon: Key },
}

export default function AdminAuditLogs() {
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState<string>('')
  
  const { data: logsData, loading } = useApi<{ data: AuditLog[] }>(
    `/admin/audit-logs?search=${search}&action=${actionFilter}&per_page=100`
  )

  const logs = logsData?.data || []

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Journal d'Audit</h1>
          <p className="text-gray-500 mt-1">Historique des actions sur la plateforme</p>
        </div>
        <Badge variant="info" className="px-3 py-1">
          {logs.length} entrées
        </Badge>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                placeholder="Rechercher un utilisateur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
            >
              <option value="">Toutes les actions</option>
              <option value="create">Création</option>
              <option value="update">Modification</option>
              <option value="delete">Suppression</option>
              <option value="view">Consultation</option>
              <option value="login">Connexion</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Logs List */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Utilisateur</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Action</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Entité</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Adresse IP</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="p-8 text-center">Chargement...</td></tr>
                ) : logs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-12 text-center">
                      <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-700">Aucune entrée</h3>
                    </td>
                  </tr>
                ) : (
                  logs.map((log) => {
                    const action = actionConfig[log.action]
                    const ActionIcon = action.icon
                    
                    return (
                      <motion.tr
                        key={log.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-slate-100 hover:bg-slate-50"
                      >
                        <td className="px-4 py-3 text-sm text-slate-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {format(new Date(log.created_at), 'dd/MM/yyyy HH:mm', { locale: fr })}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-slate-400" />
                            <div>
                              <p className="font-medium text-slate-700">{log.user?.name || 'Système'}</p>
                              <p className="text-xs text-slate-500">{log.user?.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={action.color}>
                            <ActionIcon className="w-3 h-3 mr-1" />
                            {action.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-700">
                          <span className="font-medium">{log.entity_type}</span>
                          {log.entity_id && <span className="text-slate-500"> #{log.entity_id}</span>}
                        </td>
                        <td className="px-4 py-3 text-sm font-mono text-slate-500">{log.ip_address}</td>
                      </motion.tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
