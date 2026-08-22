import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Receipt, Download, CheckCircle2, Clock, AlertCircle } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface Invoice {
  id: number
  invoice_number: string
  amount: number
  paid_amount: number
  payment_status: string
  created_at: string
  order?: { items?: Array<{ item_name: string }> }
}
interface InvoicePage { data: Invoice[]; total: number }

export default function PatientInvoices() {
  const [paying, setPaying] = useState<number | null>(null)
  const { data, loading, refetch } = useApi<InvoicePage>('/patient/invoices?per_page=30')

  const invoices    = data?.data ?? []
  const unpaidTotal = invoices
    .filter(i => i.payment_status !== 'paid')
    .reduce((s, i) => s + (i.amount - i.paid_amount), 0)

  const pay = useCallback(async (id: number, amount: number) => {
    setPaying(id)
    try {
      await apiClient.post('/patient/invoices/pay', {
        invoice_id: id,
        payment_method: 'cash',
        amount,
      })
      toast.success('Paiement enregistré')
      refetch()
    } catch { /* interceptor */ } finally { setPaying(null) }
  }, [refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Mes factures</h1>
        <p className="text-gray-500 mt-1">{data ? `${data.total} facture(s)` : '…'}</p>
      </div>

      {unpaidTotal > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle size={20} className="text-amber-600 flex-shrink-0" />
            <p className="text-amber-800 font-medium text-sm">
              Vous avez <strong>{unpaidTotal.toLocaleString('fr-FR')} MAD</strong> en attente de paiement.
            </p>
          </div>
        </motion.div>
      )}

      {loading && <div className="flex justify-center py-12"><Loader size={40} /></div>}

      <div className="space-y-3">
        {!loading && invoices.map((inv, i) => {
          const isPaid    = inv.payment_status === 'paid'
          const remaining = inv.amount - inv.paid_amount
          const items     = inv.order?.items?.map(it => it.item_name) ?? []
          return (
            <motion.div key={inv.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl flex-shrink-0 ${isPaid ? 'bg-green-50' : 'bg-amber-50'}`}>
                        <Receipt size={20} className={isPaid ? 'text-green-600' : 'text-amber-600'} />
                      </div>
                      <div>
                        <p className="font-semibold text-navy">{inv.invoice_number}</p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {new Date(inv.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                        {items.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {items.map((it, j) => <span key={j} className="px-2 py-0.5 bg-warm-200 rounded text-xs text-navy-600">{it}</span>)}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4 flex-shrink-0">
                      <div className="text-right">
                        <p className="text-xl font-display font-bold text-navy">{inv.amount.toLocaleString('fr-FR')} <span className="text-sm font-normal text-navy-400">MAD</span></p>
                        {!isPaid && inv.paid_amount > 0 && (
                          <p className="text-xs text-amber-600">Reste : {remaining.toLocaleString('fr-FR')} MAD</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {isPaid ? (
                          <Badge variant="success" className="flex items-center gap-1">
                            <CheckCircle2 size={12} /> Payé
                          </Badge>
                        ) : (
                          <div className="flex gap-2 items-center">
                            <Badge variant="warning" className="flex items-center gap-1">
                              <Clock size={12} /> En attente
                            </Badge>
                            {paying === inv.id
                              ? <Loader size={20} />
                              : <Button size="sm" onClick={() => pay(inv.id, remaining)}>Payer</Button>
                            }
                          </div>
                        )}
                        <button className="p-2 rounded-xl hover:bg-warm-200 transition-colors" title="Télécharger">
                          <Download size={15} className="text-navy-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
        {!loading && invoices.length === 0 && (
          <Card><CardContent className="py-16 text-center">
            <Receipt size={36} className="text-navy-300 mx-auto mb-3" />
            <p className="text-navy-400">Aucune facture trouvée.</p>
          </CardContent></Card>
        )}
      </div>
    </div>
  )
}
