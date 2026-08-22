import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, AlertTriangle, ShieldAlert, RefreshCw, FileSearch } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { apiClient } from '@/api/client'
import { useApi } from '@/hooks/useApi'
import toast from 'react-hot-toast'

interface ValidationResult {
  id: number
  value: string
  unit?: string
  is_abnormal: boolean
  is_critical: boolean
  tech_validated_at: string
  test?: { name_fr: string; code: string }
  technician?: { name: string }
  orderItem?: { order?: { patient?: { user?: { name: string } } } }
}
interface ValidationPage { data: ValidationResult[]; total: number }

export default function LabValidation() {
  const [acting, setActing] = useState<number | null>(null)
  const { data, loading, error, refetch } = useApi<ValidationPage>('/lab/validation/queue?per_page=20')

  const queue = data?.data ?? []

  const validate = useCallback(async (id: number) => {
    setActing(id)
    try {
      await apiClient.post(`/lab/validation/${id}/validate`)
      toast.success('Résultat validé ✓')
      refetch()
    } catch { /* interceptor */ } finally { setActing(null) }
  }, [refetch])

  const addComment = useCallback(async (id: number, comment: string) => {
    if (!comment.trim()) return
    try {
      await apiClient.post(`/lab/validation/${id}/comment`, { comment })
      toast.success('Commentaire ajouté')
      refetch()
    } catch { /* interceptor */ }
  }, [refetch])

  const groupedByPatient = queue.reduce<Record<string, ValidationResult[]>>((acc, r) => {
    const patName = r.orderItem?.order?.patient?.user?.name ?? 'Patient inconnu'
    ;(acc[patName] = acc[patName] ?? []).push(r)
    return acc
  }, {})

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Validation des résultats</h1>
          <p className="text-gray-500 mt-1">
            {loading ? '…' : `${data?.total ?? 0} résultat(s) en attente`}
          </p>
        </div>
      </div>

      {/* Skeleton Loader */}
      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border-l-4 border-l-slate-300 animate-pulse">
              <CardContent className="py-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                  </div>
                  <div className="h-8 bg-slate-200 rounded w-24" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Access Denied */}
      {!loading && (error as any)?.response?.status === 403 && (
        <Card className="border-rose-200">
          <CardContent className="py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-rose-50 flex items-center justify-center mx-auto mb-4">
              <ShieldAlert size={36} className="text-rose-500" />
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-2">Accès refusé</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-6">
              Seuls les biologistes peuvent accéder à la validation des résultats.
            </p>
            <Button variant="outline" onClick={refetch} className="gap-2">
              <RefreshCw size={16} /> Réessayer
            </Button>
          </CardContent>
        </Card>
      )}

      {!loading && !error && queue.length === 0 && (
        <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-white">
          <CardContent className="py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={40} className="text-emerald-600" />
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-2">Tout est à jour !</h3>
            <p className="text-slate-500">Aucun résultat en attente de validation.</p>
          </CardContent>
        </Card>
      )}

      {/* Error State */}
      {!loading && error && (error as any)?.response?.status !== 403 && (
        <Card className="border-amber-200">
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center mx-auto mb-4">
              <FileSearch size={28} className="text-amber-500" />
            </div>
            <h3 className="font-semibold text-navy text-lg mb-2">Erreur de chargement</h3>
            <p className="text-slate-500 mb-4">{(error as any)?.message || 'Une erreur est survenue'}</p>
            <Button onClick={refetch} variant="outline" className="gap-2">
              <RefreshCw size={16} /> Réessayer
            </Button>
          </CardContent>
        </Card>
      )}

      <AnimatePresence>
        {!loading && !error && Object.entries(groupedByPatient).map(([patName, results], gi) => (
          <motion.div key={patName} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.08 }}>
            <Card className={`border-l-4 ${results.some(r => r.is_critical) ? 'border-l-red-500' : results.some(r => r.is_abnormal) ? 'border-l-amber-400' : 'border-l-green-400'}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <CardTitle className="text-base">{patName}</CardTitle>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {results.length} paramètre(s) · Technicien : {results[0]?.technician?.name ?? '—'} ·{' '}
                      {results[0]?.tech_validated_at ? new Date(results[0].tech_validated_at).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {results.some(r => r.is_critical) && <Badge variant="danger"><AlertTriangle size={11} className="inline mr-1" />Critique</Badge>}
                    {results.map(r => (
                      acting === r.id
                        ? <Loader key={r.id} size={20} />
                        : <Button key={r.id} size="sm" className="flex items-center gap-1 bg-green-600 hover:bg-green-700"
                            onClick={() => validate(r.id)}>
                            <CheckCircle2 size={13} /> Valider #{r.test?.code ?? r.id}
                          </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-warm-200">
                        <th className="text-left py-2 text-xs text-navy-400 font-semibold">Paramètre</th>
                        <th className="text-center py-2 text-xs text-navy-400 font-semibold">Valeur</th>
                        <th className="text-center py-2 text-xs text-navy-400 font-semibold">Unité</th>
                        <th className="text-center py-2 text-xs text-navy-400 font-semibold">Statut</th>
                        <th className="text-left py-2 text-xs text-navy-400 font-semibold">Commentaire</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r) => (
                        <tr key={r.id} className={`border-b border-warm-100 last:border-0 ${r.is_critical ? 'bg-red-50/50' : r.is_abnormal ? 'bg-amber-50/40' : ''}`}>
                          <td className="py-2 font-medium text-navy">{r.test?.name_fr ?? '—'}</td>
                          <td className="py-2 text-center font-bold">
                            <span className={r.is_critical ? 'text-red-600' : r.is_abnormal ? 'text-amber-600' : 'text-green-600'}>{r.value}</span>
                          </td>
                          <td className="py-2 text-center text-navy-400 text-xs">{r.unit ?? '—'}</td>
                          <td className="py-2 text-center">
                            {r.is_critical
                              ? <Badge variant="danger"><AlertTriangle size={10} className="inline mr-1" />Critique</Badge>
                              : r.is_abnormal
                                ? <Badge variant="warning">Anormal</Badge>
                                : <Badge variant="success">Normal</Badge>
                            }
                          </td>
                          <td className="py-2">
                            <input
                              type="text"
                              placeholder="Ajouter un commentaire…"
                              className="text-xs w-full border border-warm-300 rounded-lg px-2 py-1 focus:border-teal-400 outline-none"
                              onBlur={e => addComment(r.id, e.target.value)}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
