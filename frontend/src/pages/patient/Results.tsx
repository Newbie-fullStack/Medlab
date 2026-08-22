import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FileText, Download, Share2, ChevronRight, Search, AlertCircle } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface Result {
  id: number
  value: string
  unit?: string
  is_abnormal: boolean
  status: string
  created_at: string
  test?: { name_fr: string; code: string }
  orderItem?: { order?: { doctor?: { user?: { name: string } } } }
}
interface ResultPage { data: Result[]; total: number }

export default function PatientResults() {
  const [search, setSearch]           = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'normal' | 'abnormal'>('all')
  const [sharing, setSharing]         = useState<number | null>(null)

  const url = `/patient/results?per_page=20${statusFilter === 'abnormal' ? '&abnormal=1' : ''}`
  const { data, loading } = useApi<ResultPage>(url, [statusFilter])

  const results = (data?.data ?? []).filter(r =>
    search === '' || r.test?.name_fr.toLowerCase().includes(search.toLowerCase())
  )

  const share = async (id: number) => {
    setSharing(id)
    try {
      const res = await apiClient.post<{ success: boolean; data: { url: string } }>(`/patient/results/${id}/share`)
      await navigator.clipboard.writeText(res.data.data.url)
      toast.success('Lien copié dans le presse-papier')
    } catch { /* interceptor */ } finally { setSharing(null) }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Mes résultats</h1>
        <p className="text-gray-500 mt-1">{data ? `${data.total} analyse(s)` : '…'}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher par analyse…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
        </div>
        <div className="flex gap-2">
          {(['all', 'normal', 'abnormal'] as const).map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${statusFilter === s ? 'bg-navy text-white' : 'bg-white border border-warm-300 text-navy-400 hover:border-teal-300'}`}>
              {s === 'all' ? 'Tous' : s === 'normal' ? 'Normaux' : 'Anormaux'}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="flex justify-center py-12"><Loader size={40} /></div>}

      <div className="space-y-3">
        {!loading && results.map((r, i) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl flex-shrink-0 ${!r.is_abnormal ? 'bg-green-50' : 'bg-amber-50'}`}>
                      <FileText size={20} className={!r.is_abnormal ? 'text-green-600' : 'text-amber-600'} />
                    </div>
                    <div>
                      <p className="font-semibold text-navy">{r.test?.name_fr ?? 'Analyse'}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {new Date(r.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        {r.orderItem?.order?.doctor?.user?.name ? ` · ${r.orderItem.order.doctor.user.name}` : ''}
                      </p>
                      <p className="text-sm font-bold text-navy mt-1">{r.value} {r.unit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Badge variant={!r.is_abnormal ? 'success' : 'warning'}>{!r.is_abnormal ? 'Normal' : 'À surveiller'}</Badge>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-xl hover:bg-warm-200 transition-colors" title="Télécharger">
                        <Download size={15} className="text-navy-400" />
                      </button>
                      <button onClick={() => share(r.id)} className="p-2 rounded-xl hover:bg-warm-200 transition-colors" title="Partager">
                        {sharing === r.id ? <Loader size={20} /> : <Share2 size={15} className="text-navy-400" />}
                      </button>
                      <Link to={`/patient/results/${r.id}`} className="p-2 rounded-xl hover:bg-warm-200 transition-colors">
                        <ChevronRight size={15} className="text-navy-400" />
                      </Link>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        {!loading && results.length === 0 && (
          <Card><CardContent className="py-16 text-center">
            <AlertCircle size={36} className="text-navy-300 mx-auto mb-3" />
            <p className="text-navy-400">Aucun résultat trouvé.</p>
          </CardContent></Card>
        )}
      </div>
    </div>
  )
}
