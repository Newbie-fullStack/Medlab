import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Users, FileText, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'

interface DoctorPatient {
  id: number
  user?: { name: string; email: string }
  cin?: string
  date_of_birth?: string
  phone?: string
  last_appointment_at?: string
  results_count?: number
  pending_results_count?: number
}
interface PatientPage { data: DoctorPatient[]; total: number; last_page: number }

export default function DoctorPatients() {
  const [search, setSearch] = useState('')
  const [page, setPage]     = useState(1)

  const url = `/doctor/patients?page=${page}&per_page=15${search ? `&search=${encodeURIComponent(search)}` : ''}`
  const { data, loading } = useApi<PatientPage>(url, [page, search])

  const patients = data?.data ?? []

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Mes patients</h1>
        <p className="text-gray-500 mt-1">{data ? `${data.total} patients suivis` : '…'}</p>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="Rechercher par nom ou CIN…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-warm-300 overflow-hidden shadow-sm">
        <div className="grid grid-cols-6 px-6 py-3 bg-warm-100 border-b border-warm-300 text-xs font-semibold text-navy-400 uppercase tracking-wide">
          <span className="col-span-2">Patient</span>
          <span>CIN</span>
          <span>Dernière visite</span>
          <span>Résultats</span>
          <span>Actions</span>
        </div>

        {loading && (
          <div className="flex justify-center py-12"><Loader size={40} /></div>
        )}

        {!loading && patients.map((p, i) => {
          const name = p.user?.name ?? 'Patient'
          return (
            <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
              className="grid grid-cols-6 px-6 py-4 border-b border-warm-200 last:border-0 hover:bg-warm-50 transition-colors items-center">
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">{name}</p>
                  <p className="text-xs text-gray-500">{p.date_of_birth ? new Date(p.date_of_birth).toLocaleDateString('fr-FR') : p.user?.email ?? '—'}</p>
                </div>
              </div>
              <span className="text-sm text-navy-400 font-mono">{p.cin ?? '—'}</span>
              <span className="text-sm text-navy-400">{p.last_appointment_at ? new Date(p.last_appointment_at).toLocaleDateString('fr-FR') : '—'}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-navy">{p.results_count ?? 0}</span>
                {(p.pending_results_count ?? 0) > 0 && (
                  <Badge variant="warning">{p.pending_results_count} en attente</Badge>
                )}
              </div>
              <div className="flex gap-2">
                <button className="p-1.5 rounded-lg hover:bg-warm-200 transition-colors" title="Voir les résultats">
                  <Eye size={15} className="text-navy-400" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-warm-200 transition-colors" title="Nouvelle ordonnance">
                  <FileText size={15} className="text-navy-400" />
                </button>
              </div>
            </motion.div>
          )
        })}

        {!loading && patients.length === 0 && (
          <div className="py-12 text-center">
            <Users size={32} className="text-navy-300 mx-auto mb-3" />
            <p className="text-navy-400 text-sm">Aucun patient trouvé.</p>
          </div>
        )}
      </div>

      {data && data.last_page > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-2 rounded-xl border border-warm-300 hover:bg-warm-100 disabled:opacity-40 transition-colors">
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm text-navy-400">Page {page} / {data.last_page}</span>
          <button onClick={() => setPage(p => Math.min(data.last_page, p + 1))} disabled={page === data.last_page} className="p-2 rounded-xl border border-warm-300 hover:bg-warm-100 disabled:opacity-40 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
