import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, UserPlus, Trash2, ShieldCheck, Ban, ChevronLeft, ChevronRight, X, Eye, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Loader from '@/components/ui/Loader'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface ApiUser {
  id: number
  name: string
  email: string
  is_verified: boolean
  created_at: string
  roles: Array<{ name: string }>
}
interface UserPage { data: ApiUser[]; total: number; last_page: number; current_page: number }

const roleStyle: Record<string, string> = {
  patient:     'bg-teal-100 text-teal-700',
  doctor:      'bg-blue-100 text-blue-700',
  technician:  'bg-violet-100 text-violet-700',
  biologist:   'bg-indigo-100 text-indigo-700',
  receptionist:'bg-orange-100 text-orange-700',
  nurse:       'bg-pink-100 text-pink-700',
  admin:       'bg-red-100 text-red-700',
  super_admin: 'bg-red-100 text-red-700',
}

const ROLES = ['patient', 'doctor', 'technician', 'biologist', 'receptionist', 'nurse', 'admin']
const ROLE_LABELS: Record<string, string> = {
  patient: 'Patient', doctor: 'Médecin', technician: 'Technicien',
  biologist: 'Biologiste', receptionist: 'Réceptionniste', nurse: 'Infirmier(e)', admin: 'Admin',
}

const empty = { name: '', email: '', phone: '', password: '', role: 'patient' }

export default function AdminUsers() {
  const [search, setSearch]         = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [page, setPage]             = useState(1)
  const [acting, setActing]         = useState<number | null>(null)
  const [showModal, setShowModal]   = useState(false)
  const [form, setForm]             = useState(empty)
  const [saving, setSaving]         = useState(false)
  const [showPwd, setShowPwd]       = useState(false)

  const url = `/admin/users?page=${page}&per_page=15${search ? `&search=${encodeURIComponent(search)}` : ''}${roleFilter !== 'all' ? `&role=${roleFilter}` : ''}`
  const { data, loading, refetch } = useApi<UserPage>(url, [page, search, roleFilter])

  const users    = data?.data ?? []
  const totalStr = data?.total ? `${data.total} comptes` : '…'

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  const handleAdd = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone || !form.password) {
      toast.error('Tous les champs sont requis')
      return
    }
    setSaving(true)
    try {
      await apiClient.post('/admin/users', form)
      toast.success('Utilisateur créé avec succès')
      setShowModal(false)
      setForm(empty)
      refetch()
    } catch { /* interceptor */ } finally { setSaving(false) }
  }, [form, refetch])

  const doAction = useCallback(async (id: number, action: 'activate' | 'suspend' | 'delete') => {
    setActing(id)
    try {
      if (action === 'delete') {
        await apiClient.delete(`/admin/users/${id}`)
        toast.success('Utilisateur supprimé')
      } else {
        await apiClient.put(`/admin/users/${id}`, { is_verified: action === 'activate' })
        toast.success(action === 'activate' ? 'Compte activé' : 'Compte suspendu')
      }
      refetch()
    } catch { /* interceptor */ } finally { setActing(null) }
  }, [refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Utilisateurs</h1>
          <p className="text-gray-500 mt-1">{totalStr} enregistrés</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="flex items-center gap-2">
          <UserPlus size={16} /> Ajouter
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }} placeholder="Rechercher nom, email…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'patient', 'doctor', 'technician', 'biologist', 'admin'].map(r => (
            <button key={r} onClick={() => { setRoleFilter(r); setPage(1) }}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all capitalize ${roleFilter === r ? 'bg-navy text-white' : 'bg-white border border-warm-300 text-navy-400 hover:border-teal-300'}`}>
              {r === 'all' ? 'Tous' : r === 'patient' ? 'Patient' : r === 'doctor' ? 'Doctor' : r === 'technician' ? 'Technician' : r === 'biologist' ? 'Biologist' : 'Admin'}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-warm-300 overflow-hidden shadow-sm">
        <div className="grid grid-cols-6 px-6 py-3 bg-warm-100 border-b border-warm-300 text-xs font-semibold text-navy-400 uppercase tracking-wide">
          <span className="col-span-2">Utilisateur</span><span>Rôle</span><span>Statut</span><span>Inscrit le</span><span>Actions</span>
        </div>

        {loading && <Loader size={40} className="py-12" />}

        {!loading && users.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-10">Aucun utilisateur trouvé.</p>
        )}

        {!loading && users.map((u, i) => {
          const roleName = u.roles[0]?.name ?? 'patient'
          return (
            <motion.div key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="grid grid-cols-6 px-6 py-4 border-b border-warm-200 last:border-0 hover:bg-warm-50 transition-colors items-center">
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {u.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-navy text-sm">{u.name}</p>
                  <p className="text-xs text-gray-500">{u.email}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold w-fit capitalize ${roleStyle[roleName] ?? 'bg-gray-100 text-gray-600'}`}>{roleName}</span>
              <Badge variant={u.is_verified ? 'success' : 'warning'}>{u.is_verified ? 'Actif' : 'En attente'}</Badge>
              <span className="text-sm text-navy-400">{new Date(u.created_at).toLocaleDateString('fr-FR')}</span>
              <div className="flex gap-2">
                {acting === u.id
                  ? <Loader size={20} />
                  : <>
                      <button onClick={() => doAction(u.id, 'activate')} className="p-1.5 rounded-lg hover:bg-green-50 transition-colors" title="Activer"><ShieldCheck size={15} className="text-green-600" /></button>
                      <button onClick={() => doAction(u.id, 'suspend')}  className="p-1.5 rounded-lg hover:bg-amber-50 transition-colors" title="Suspendre"><Ban size={15} className="text-amber-600" /></button>
                      <button onClick={() => doAction(u.id, 'delete')}   className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" title="Supprimer"><Trash2 size={15} className="text-red-500" /></button>
                    </>
                }
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Pagination */}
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

      {/* ── Add User Modal ── */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-warm-200 bg-gradient-to-r from-navy to-teal">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">
                    <UserPlus size={18} className="text-white" />
                  </div>
                  <h2 className="text-lg font-display font-bold text-white">Nouvel utilisateur</h2>
                </div>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <X size={18} className="text-white" />
                </button>
              </div>

              {/* Modal form */}
              <form onSubmit={handleAdd} className="p-6 space-y-4">
                <Input
                  label="Nom complet"
                  placeholder="Mohammed Alami"
                  value={form.name}
                  onChange={set('name')}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="exemple@email.com"
                  value={form.email}
                  onChange={set('email')}
                  required
                />
                <Input
                  label="Téléphone"
                  placeholder="+212600000000"
                  value={form.phone}
                  onChange={set('phone')}
                  required
                />

                {/* Password with toggle */}
                <div className="relative">
                  <Input
                    label="Mot de passe"
                    type={showPwd ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={set('password')}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-8 text-gray-400 hover:text-gray-600"
                  >
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                {/* Role selector */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Rôle</label>
                  <select
                    value={form.role}
                    onChange={set('role')}
                    className="w-full px-3 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white"
                  >
                    {ROLES.map(r => (
                      <option key={r} value={r}>{ROLE_LABELS[r]}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="secondary" onClick={() => setShowModal(false)} className="flex-1">
                    Annuler
                  </Button>
                  <Button type="submit" disabled={saving} className="flex-1 flex items-center justify-center gap-2">
                    {saving ? <Loader size={20} /> : <UserPlus size={16} />}
                    {saving ? 'Création…' : 'Créer le compte'}
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
