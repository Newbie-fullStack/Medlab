import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Edit2, Trash2, ToggleLeft, ToggleRight, ChevronLeft, ChevronRight, FlaskConical, X, CheckCircle2 } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface ApiTest {
  id: number
  code: string
  name_fr: string
  name_ar?: string
  category?: { name_fr: string }
  price: number
  turnaround_time?: number
  is_active: boolean
}
interface TestPage { data: ApiTest[]; total: number; last_page: number }
interface Category { id: number; name_fr: string }
interface CatPage   { data: Category[] }

const SAMPLE_TYPES = ['Sang','Sérum','Plasma','Urine','Selles','LCR','Crachat','Écouvillonnage','Autre']

const emptyForm = {
  category_id: '',
  code: '',
  name_fr: '',
  name_ar: '',
  description_fr: '',
  price: '',
  turnaround_hours: '',
  sample_type: 'Sang',
  requires_fasting: false,
  is_active: true,
  is_urgent_available: false,
  urgent_price: '',
  urgent_turnaround_hours: '',
}

export default function AdminTests() {
  const [search, setSearch] = useState('')
  const [page, setPage]     = useState(1)
  const [acting, setActing] = useState<number | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving]       = useState(false)
  const [form, setForm]           = useState({ ...emptyForm })

  const { data: catData, loading: catLoading } = useApi<CatPage>('/admin/test-categories?per_page=100')
  
  // Default categories fallback if API fails
  const defaultCategories = [
    { id: 1, name_fr: 'Biochimie', name_en: 'Biochemistry' },
    { id: 2, name_fr: 'Hématologie', name_en: 'Hematology' },
    { id: 3, name_fr: 'Microbiologie', name_en: 'Microbiology' },
    { id: 4, name_fr: 'Immunologie', name_en: 'Immunology' },
    { id: 5, name_fr: 'Sérologie', name_en: 'Serology' },
    { id: 6, name_fr: 'Hormones', name_en: 'Hormones' },
  ]
  
  const categories = (catData?.data?.length ? catData.data : defaultCategories) ?? defaultCategories

  const set = (k: keyof typeof emptyForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))
  const toggle = (k: 'requires_fasting' | 'is_active' | 'is_urgent_available') =>
    setForm(f => ({ ...f, [k]: !f[k] }))

  const url = `/admin/tests?page=${page}&per_page=15${search ? `&search=${encodeURIComponent(search)}` : ''}`
  const { data, loading, refetch } = useApi<TestPage>(url, [page, search])

  const handleSave = useCallback(async () => {
    if (!form.category_id) { toast.error('Sélectionnez une catégorie'); return }
    if (!form.code.trim())    { toast.error('Le code est requis'); return }
    if (!form.name_fr.trim()) { toast.error('Le nom est requis'); return }
    if (!form.price)          { toast.error('Le prix est requis'); return }
    if (!form.turnaround_hours) { toast.error('Le délai est requis'); return }
    setSaving(true)
    try {
      await apiClient.post('/admin/tests', {
        ...form,
        price: Number(form.price),
        turnaround_hours: Number(form.turnaround_hours),
        urgent_price: form.urgent_price ? Number(form.urgent_price) : undefined,
        urgent_turnaround_hours: form.urgent_turnaround_hours ? Number(form.urgent_turnaround_hours) : undefined,
      })
      toast.success('Analyse créée avec succès')
      setShowModal(false)
      setForm({ ...emptyForm })
      refetch()
    } catch { /* interceptor */ } finally { setSaving(false) }
  }, [form, refetch])

  const tests    = data?.data ?? []
  const totalStr = data?.total ? `${data.total} analyses` : '…'

  const toggleActive = useCallback(async (t: ApiTest) => {
    setActing(t.id)
    try {
      await apiClient.put(`/admin/tests/${t.id}`, { is_active: !t.is_active })
      toast.success(t.is_active ? 'Analyse désactivée' : 'Analyse activée')
      refetch()
    } catch { /* interceptor */ } finally { setActing(null) }
  }, [refetch])

  const deleteTest = useCallback(async (id: number) => {
    if (!confirm('Supprimer cette analyse ?')) return
    setActing(id)
    try {
      await apiClient.delete(`/admin/tests/${id}`)
      toast.success('Analyse supprimée')
      refetch()
    } catch { /* interceptor */ } finally { setActing(null) }
  }, [refetch])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Catalogue des analyses</h1>
          <p className="text-gray-500 mt-1">{totalStr} référencées</p>
        </div>
        <Button className="flex items-center gap-2" onClick={() => setShowModal(true)}><Plus size={16} /> Ajouter une analyse</Button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
          placeholder="Rechercher par nom, code, catégorie…"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
      </div>

      <div className="bg-white rounded-2xl border border-warm-300 overflow-hidden shadow-sm">
        <div className="grid grid-cols-7 px-6 py-3 bg-warm-100 border-b border-warm-300 text-xs font-semibold text-navy-400 uppercase tracking-wide">
          <span>Code</span><span className="col-span-2">Analyse</span><span>Catégorie</span><span>Prix</span><span>Délai</span><span>Actions</span>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-12">
            <Loader size={40} />
          </div>
        )}

        {!loading && tests.length === 0 && (
          <p className="text-center text-gray-400 text-sm py-10">Aucune analyse trouvée.</p>
        )}

        {!loading && tests.map((t, i) => (
          <motion.div key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
            className="grid grid-cols-7 px-6 py-4 border-b border-warm-200 last:border-0 hover:bg-warm-50 transition-colors items-center">
            <span className="font-mono font-bold text-teal-700 text-sm">{t.code}</span>
            <div className="col-span-2">
              <p className="font-medium text-navy text-sm">{t.name_fr}</p>
              <Badge variant={t.is_active ? 'success' : 'danger'} className="mt-1">{t.is_active ? 'Actif' : 'Inactif'}</Badge>
            </div>
            <span className="text-sm text-navy-400">{t.category?.name_fr ?? '—'}</span>
            <span className="font-semibold text-navy text-sm">{t.price} MAD</span>
            <span className="text-sm text-navy-400">{t.turnaround_time ? `${t.turnaround_time}h` : '—'}</span>
            <div className="flex gap-2 items-center">
              {acting === t.id
                ? <Loader size={20} />
                : <>
                    <button onClick={() => toggleActive(t)} className="p-1.5 rounded-lg hover:bg-warm-200 transition-colors" title={t.is_active ? 'Désactiver' : 'Activer'}>
                      {t.is_active ? <ToggleRight size={16} className="text-teal-600" /> : <ToggleLeft size={16} className="text-gray-400" />}
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-warm-200 transition-colors"><Edit2 size={14} className="text-navy-400" /></button>
                    <button onClick={() => deleteTest(t.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Trash2 size={14} className="text-red-500" /></button>
                  </>
              }
            </div>
          </motion.div>
        ))}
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
      {/* ── Add Test Modal ── */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-navy to-teal rounded-t-3xl flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl"><FlaskConical size={18} className="text-white" /></div>
                  <h2 className="text-lg font-display font-bold text-white">Nouvelle analyse</h2>
                </div>
                <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                  <X size={18} className="text-white" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5 overflow-y-auto">

                {/* Row 1 : Catégorie + Code */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Catégorie <span className="text-red-500">*</span></label>
                    <select value={form.category_id} onChange={set('category_id')}
                      disabled={catLoading}
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white disabled:opacity-50">
                      <option value="">{catLoading ? 'Chargement...' : '— Choisir —'}</option>
                      {categories.length === 0 && !catLoading && (
                        <option value="" disabled>Aucune catégorie disponible</option>
                      )}
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name_fr}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Code <span className="text-red-500">*</span></label>
                    <input value={form.code} onChange={set('code')} placeholder="NFS, HBA1C…"
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                </div>

                {/* Row 2 : Nom FR + Nom AR */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Nom (français) <span className="text-red-500">*</span></label>
                    <input value={form.name_fr} onChange={set('name_fr')} placeholder="Numération Formule Sanguine"
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Nom (arabe)</label>
                    <input value={form.name_ar} onChange={set('name_ar')} placeholder="تعداد الدم الكامل" dir="rtl"
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                </div>

                {/* Row 3 : Prix + Délai + Type prélèvement */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Prix (MAD) <span className="text-red-500">*</span></label>
                    <input type="number" min="0" value={form.price} onChange={set('price')} placeholder="120"
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Délai (heures) <span className="text-red-500">*</span></label>
                    <input type="number" min="1" value={form.turnaround_hours} onChange={set('turnaround_hours')} placeholder="24"
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Type prélèvement <span className="text-red-500">*</span></label>
                    <select value={form.sample_type} onChange={set('sample_type')}
                      className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white">
                      {SAMPLE_TYPES.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5">Description</label>
                  <textarea rows={2} value={form.description_fr} onChange={set('description_fr')}
                    placeholder="Indications cliniques, préparation du patient…"
                    className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm resize-none" />
                </div>

                {/* Toggles */}
                <div className="flex flex-wrap gap-3">
                  {([
                    { key: 'is_active',          label: 'Active',          color: 'teal'   },
                    { key: 'requires_fasting',    label: 'À jeun requis',   color: 'amber'  },
                    { key: 'is_urgent_available', label: 'Urgent dispo',    color: 'red'    },
                  ] as const).map(({ key, label, color }) => (
                    <button key={key} type="button" onClick={() => toggle(key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all
                        ${ form[key]
                          ? color === 'teal'  ? 'border-teal-500  bg-teal-50  text-teal-700'
                          : color === 'amber' ? 'border-amber-400 bg-amber-50 text-amber-700'
                                             : 'border-red-400   bg-red-50   text-red-700'
                          : 'border-warm-300 text-gray-500 hover:border-teal-200' }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${ form[key] ? 'bg-current' : 'bg-gray-300' }`} />
                      {label}
                    </button>
                  ))}
                </div>

                {/* Urgent fields */}
                {form.is_urgent_available && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">Prix urgent (MAD)</label>
                      <input type="number" min="0" value={form.urgent_price} onChange={set('urgent_price')} placeholder="200"
                        className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">Délai urgent (h)</label>
                      <input type="number" min="1" value={form.urgent_turnaround_hours} onChange={set('urgent_turnaround_hours')} placeholder="4"
                        className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                    </div>
                  </motion.div>
                )}

                {/* Footer */}
                <div className="flex gap-3 pt-1">
                  <Button variant="secondary" className="flex-1" onClick={() => setShowModal(false)}>Annuler</Button>
                  <Button className="flex-1 flex items-center justify-center gap-2" disabled={saving} onClick={handleSave}>
                    {saving ? <Loader size={18} /> : <CheckCircle2 size={15} />}
                    {saving ? 'Enregistrement…' : 'Créer l\'analyse'}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
