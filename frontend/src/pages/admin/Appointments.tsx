import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Search, CheckCircle, XCircle, Clock, Home, Building2, Phone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/api/client'
import { toast } from 'react-hot-toast'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Appointment {
  id: number
  patient: { user: { name: string; phone: string } }
  slot_datetime: string
  type: 'lab' | 'home'
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  notes?: string
}

const statusConfig = {
  pending: { label: 'En attente', color: 'bg-amber-100 text-amber-700', icon: Clock },
  confirmed: { label: 'Confirmé', color: 'bg-blue-100 text-blue-700', icon: CheckCircle },
  completed: { label: 'Terminé', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  cancelled: { label: 'Annulé', color: 'bg-red-100 text-red-700', icon: XCircle },
}

export default function AdminAppointments() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [typeFilter, setTypeFilter] = useState<string>('')
  
  const { data: appointmentsData, loading, refetch } = useApi<{ data: Appointment[] }>(
    `/admin/appointments?search=${search}&status=${statusFilter}&type=${typeFilter}&per_page=50`
  )

  const appointments = appointmentsData?.data || []

  const handleConfirm = async (id: number) => {
    try {
      await apiClient.post(`/admin/appointments/${id}/confirm`)
      toast.success('Rendez-vous confirmé')
      refetch()
    } catch (error) {
      toast.error('Erreur lors de la confirmation')
    }
  }

  const handleCancel = async (id: number) => {
    try {
      await apiClient.post(`/admin/appointments/${id}/cancel`)
      toast.success('Rendez-vous annulé')
      refetch()
    } catch (error) {
      toast.error('Erreur lors de l\'annulation')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Gestion des Rendez-vous</h1>
          <p className="text-gray-500 mt-1">Vue d'ensemble de tous les rendez-vous</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="info" className="px-3 py-1">
            {appointments.length} rendez-vous
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                placeholder="Rechercher un patient..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
            >
              <option value="">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmé</option>
              <option value="completed">Terminé</option>
              <option value="cancelled">Annulé</option>
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm"
            >
              <option value="">Tous les types</option>
              <option value="lab">Au laboratoire</option>
              <option value="home">À domicile</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments List */}
      <div className="grid gap-4">
        {loading ? (
          <Card><CardContent className="p-8 text-center">Chargement...</CardContent></Card>
        ) : appointments.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-700">Aucun rendez-vous</h3>
              <p className="text-slate-500 mt-1">Aucun rendez-vous ne correspond à vos critères</p>
            </CardContent>
          </Card>
        ) : (
          appointments.map((apt) => {
            const status = statusConfig[apt.status]
            const StatusIcon = status.icon
            
            return (
              <motion.div
                key={apt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg ${apt.type === 'home' ? 'bg-orange-50' : 'bg-teal-50'}`}>
                          {apt.type === 'home' ? (
                            <Home className="w-5 h-5 text-orange-500" />
                          ) : (
                            <Building2 className="w-5 h-5 text-teal-500" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-navy">{apt.patient.user.name}</h3>
                            <Badge className={status.color}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {status.label}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                            <Phone className="w-3 h-3" />
                            {apt.patient.user.phone}
                          </p>
                          <p className="text-sm font-medium text-slate-700 mt-2">
                            {format(new Date(apt.slot_datetime), 'EEEE d MMMM yyyy à HH:mm', { locale: fr })}
                          </p>
                          {apt.notes && (
                            <p className="text-sm text-slate-500 mt-2 italic">"{apt.notes}"</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {apt.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => handleConfirm(apt.id)}
                              className="bg-green-500 hover:bg-green-600"
                            >
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Confirmer
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCancel(apt.id)}
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <XCircle className="w-4 h-4 mr-1" />
                              Annuler
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })
        )}
      </div>
    </div>
  )
}
