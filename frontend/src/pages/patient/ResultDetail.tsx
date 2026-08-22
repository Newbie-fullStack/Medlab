import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Share2, CheckCircle2, AlertTriangle, Calendar, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const mockResult = {
  id: 1,
  title: 'NFS + Glycémie',
  date: '2024-05-10',
  doctor: 'Dr. Nadia Chraibi',
  status: 'abnormal',
  values: [
    { name: 'Globules rouges', value: '4.2', unit: 'M/µL', ref: '4.5–5.5', status: 'low' },
    { name: 'Hémoglobine', value: '11.8', unit: 'g/dL', ref: '13.0–17.0', status: 'low' },
    { name: 'VGM', value: '78', unit: 'fL', ref: '80–100', status: 'low' },
    { name: 'Leucocytes', value: '6.8', unit: 'G/L', ref: '4.0–10.0', status: 'normal' },
    { name: 'Plaquettes', value: '298', unit: 'G/L', ref: '150–400', status: 'normal' },
    { name: 'Glycémie à jeun', value: '6.2', unit: 'mmol/L', ref: '3.9–5.6', status: 'high' },
  ],
  comment: "Discrète anémie microcytaire pouvant évoquer une carémie martiale. Glycémie légèrement élevée à contrôler. Suivi médical recommandé.",
}

const statusIcon = (s: string) => {
  if (s === 'normal') return <CheckCircle2 size={16} className="text-green-500" />
  return <AlertTriangle size={16} className="text-amber-500" />
}

export default function PatientResultDetail() {
  const r = mockResult
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Link to="/patient/results" className="p-2 rounded-xl hover:bg-warm-300 transition-colors">
          <ArrowLeft size={20} className="text-navy" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-display font-bold text-navy">{r.title}</h1>
          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
            <span className="flex items-center gap-1"><Calendar size={13} /> {new Date(r.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            <span className="flex items-center gap-1"><User size={13} /> {r.doctor}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex items-center gap-2"><Download size={15} /> PDF</Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2"><Share2 size={15} /> Partager</Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>Résultats détaillés</CardTitle></CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-warm-300 bg-warm-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-navy-400 uppercase tracking-wide">Paramètre</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-navy-400 uppercase tracking-wide">Résultat</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-navy-400 uppercase tracking-wide">Unité</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-navy-400 uppercase tracking-wide">Référence</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-navy-400 uppercase tracking-wide">Statut</th>
                </tr>
              </thead>
              <tbody>
                {r.values.map((v, i) => (
                  <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
                    className={`border-b border-warm-200 last:border-0 hover:bg-warm-50 transition-colors ${v.status !== 'normal' ? 'bg-amber-50/30' : ''}`}>
                    <td className="px-6 py-4 font-medium text-navy text-sm">{v.name}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`font-bold text-lg ${
                        v.status === 'normal' ? 'text-green-600' :
                        v.status === 'high' ? 'text-red-600' : 'text-amber-600'
                      }`}>{v.value}</span>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-navy-400">{v.unit}</td>
                    <td className="px-6 py-4 text-center text-sm text-navy-400">{v.ref}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-1.5">
                        {statusIcon(v.status)}
                        <Badge variant={v.status === 'normal' ? 'success' : 'warning'}>
                          {v.status === 'normal' ? 'Normal' : v.status === 'high' ? 'Élevé' : 'Bas'}
                        </Badge>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-teal-500">
        <CardContent className="p-6">
          <h3 className="font-display font-bold text-navy mb-2">Commentaire du biologiste</h3>
          <p className="text-navy-400 text-sm leading-relaxed">{r.comment}</p>
        </CardContent>
      </Card>
    </div>
  )
}
