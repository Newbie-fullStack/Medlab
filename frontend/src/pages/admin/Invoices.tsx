import { useState } from 'react'
import { motion } from 'framer-motion'
import { Receipt, Search, Download, CheckCircle, Clock, AlertCircle, FileText } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/api/client'
import { toast } from 'react-hot-toast'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Invoice {
  id: number
  invoice_number: string
  order: { patient: { user: { name: string } } }
  total_amount: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  created_at: string
  paid_at?: string
}

const statusConfig = {
  draft: { label: 'Brouillon', color: 'bg-slate-100 text-slate-700', icon: FileText },
  sent: { label: 'Envoyée', color: 'bg-blue-100 text-blue-700', icon: Clock },
  paid: { label: 'Payée', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  overdue: { label: 'En retard', color: 'bg-red-100 text-red-700', icon: AlertCircle },
  cancelled: { label: 'Annulée', color: 'bg-gray-100 text-gray-700', icon: FileText },
}

export default function AdminInvoices() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  
  const { data: invoicesData, loading, refetch } = useApi<{ data: Invoice[] }>(
    `/admin/invoices?search=${search}&status=${statusFilter}&per_page=50`
  )

  const invoices = invoicesData?.data || []

  const handleDownload = async (id: number) => {
    try {
      const response = await apiClient.get(`/admin/invoices/${id}/pdf`)
      if (response.data.success) {
        window.open(response.data.data.url, '_blank')
      }
    } catch (error) {
      toast.error('Erreur lors du téléchargement')
    }
  }

  const totalRevenue = invoices
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.total_amount, 0)

  const pendingAmount = invoices
    .filter((inv) => inv.status === 'sent' || inv.status === 'overdue')
    .reduce((sum, inv) => sum + inv.total_amount, 0)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Gestion des Factures</h1>
          <p className="text-gray-500 mt-1">Suivi des paiements et facturation</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="p-6">
            <p className="text-sm text-green-600 font-medium">Revenus payés</p>
            <p className="text-3xl font-bold text-green-700 mt-1">
              {totalRevenue.toLocaleString('fr-FR')} MAD
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
          <CardContent className="p-6">
            <p className="text-sm text-amber-600 font-medium">En attente</p>
            <p className="text-3xl font-bold text-amber-700 mt-1">
              {pendingAmount.toLocaleString('fr-FR')} MAD
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="p-6">
            <p className="text-sm text-blue-600 font-medium">Total factures</p>
            <p className="text-3xl font-bold text-blue-700 mt-1">{invoices.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input
                placeholder="Rechercher une facture..."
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
              <option value="draft">Brouillon</option>
              <option value="sent">Envoyée</option>
              <option value="paid">Payée</option>
              <option value="overdue">En retard</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Invoices List */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">N° Facture</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Patient</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Montant</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Statut</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={6} className="p-8 text-center">Chargement...</td></tr>
                ) : invoices.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-12 text-center">
                      <Receipt className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-700">Aucune facture</h3>
                    </td>
                  </tr>
                ) : (
                  invoices.map((invoice) => {
                    const status = statusConfig[invoice.status]
                    const StatusIcon = status.icon
                    
                    return (
                      <motion.tr
                        key={invoice.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="border-b border-slate-100 hover:bg-slate-50"
                      >
                        <td className="px-4 py-3 font-medium text-navy">{invoice.invoice_number}</td>
                        <td className="px-4 py-3 text-slate-700">{invoice.order.patient.user.name}</td>
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {invoice.total_amount.toLocaleString('fr-FR')} MAD
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={status.color}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {status.label}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-500">
                          {format(new Date(invoice.created_at), 'dd/MM/yyyy', { locale: fr })}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDownload(invoice.id)}
                            className="gap-1"
                          >
                            <Download className="w-4 h-4" />
                            PDF
                          </Button>
                        </td>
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
