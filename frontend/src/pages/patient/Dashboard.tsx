import { useNavigate } from 'react-router-dom'
import { Calendar, FileText, Receipt, Clock } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useApi } from '@/hooks/useApi'
import { useAuthStore } from '@/stores/authStore'

interface AppointmentPage {
  total: number
  data: Array<{ id: number; slot_datetime: string; type: string; status: string }>
}
interface ResultPage {
  total: number
  data: Array<{ id: number; created_at: string; test?: { name_fr: string }; is_abnormal: boolean }>
}
interface InvoicePage {
  total: number
  data: Array<{ id: number; payment_status: string; amount: number }>
}

export default function PatientDashboard() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  const { data: apptPage }    = useApi<AppointmentPage>('/patient/appointments?per_page=3')
  const { data: resultsPage } = useApi<ResultPage>('/patient/results?per_page=3')
  const { data: invoicesPage } = useApi<InvoicePage>('/patient/invoices?per_page=3')

  const upcomingCount  = apptPage?.data.filter(a => ['pending','confirmed'].includes(a.status)).length ?? 0
  const pendingResults = resultsPage?.data.filter(r => !r.is_abnormal).length ?? 0
  const doneResults    = resultsPage?.total ?? 0
  const unpaidInvoices = invoicesPage?.data.filter(i => i.payment_status !== 'paid').length ?? 0

  const stats = [
    { title: 'Rendez-vous à venir',   value: String(upcomingCount),  icon: Calendar, color: 'text-teal',        bgColor: 'bg-teal-50' },
    { title: 'Résultats en attente',  value: String(pendingResults), icon: Clock,    color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    { title: 'Résultats disponibles', value: String(doneResults),    icon: FileText, color: 'text-green-600',  bgColor: 'bg-green-50' },
    { title: 'Factures impayées',     value: String(unpaidInvoices), icon: Receipt,  color: 'text-blue-600',   bgColor: 'bg-blue-50' },
  ]

  const upcomingAppointments = apptPage?.data.filter(a => ['pending','confirmed'].includes(a.status)).slice(0, 3) ?? []
  const recentResults        = resultsPage?.data.slice(0, 3) ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">
          Bonjour, {user?.name?.split(' ')[0] ?? 'Mohammed'} 👋
        </h1>
        <p className="text-gray-600 mt-1">
          Voici un aperçu de votre espace patient
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-navy mt-2">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle>Prochains rendez-vous</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 bg-warm-200 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <Calendar className="h-5 w-5 text-teal" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">
                        {new Date(appointment.slot_datetime).toLocaleDateString('fr-FR', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(appointment.slot_datetime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} • {appointment.type === 'lab' ? 'Au laboratoire' : 'À domicile'}
                      </p>
                    </div>
                  </div>
                  <Badge variant={appointment.status === 'confirmed' ? 'success' : 'warning'}>
                    {appointment.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full" onClick={() => navigate('/patient/appointments')}>
                Voir tous les rendez-vous
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Results */}
        <Card>
          <CardHeader>
            <CardTitle>Résultats récents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentResults.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-4 bg-warm-200 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <FileText className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-navy">{result.test?.name_fr ?? 'Analyse'}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(result.created_at).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <Badge variant={result.is_abnormal ? 'warning' : 'success'}>{result.is_abnormal ? 'Anormal' : 'Normal'}</Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full" onClick={() => navigate('/patient/results')}>
                Voir tous les résultats
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-auto py-4 flex-col space-y-2" onClick={() => navigate('/patient/appointments')}>
              <Calendar className="h-6 w-6" />
              <span>Prendre rendez-vous</span>
            </Button>
            <Button variant="secondary" className="h-auto py-4 flex-col space-y-2" onClick={() => navigate('/patient/results')}>
              <FileText className="h-6 w-6" />
              <span>Consulter mes résultats</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col space-y-2" onClick={() => navigate('/patient/invoices')}>
              <Receipt className="h-6 w-6" />
              <span>Payer une facture</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
