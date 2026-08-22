import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Save, Bell, Globe, Building2, CheckCircle2 } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiClient } from '@/api/client'
import toast from 'react-hot-toast'

type SettingMap = Record<string, string>

export default function AdminSettings() {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved]   = useState(false)
  const [lab, setLab] = useState({ name: '', address: '', phone: '', email: '', siret: '' })
  const [notifs, setNotifs] = useState({ sms: false, email: false, whatsapp: false })

  useEffect(() => {
    apiClient.get<{ success: boolean; data: SettingMap }>('/admin/settings').then(res => {
      const s = res.data.data ?? {}
      setLab({
        name:    s['lab_name']    ?? 'MedLab Maroc',
        address: s['lab_address'] ?? '',
        phone:   s['lab_phone']   ?? '',
        email:   s['lab_email']   ?? '',
        siret:   s['lab_siret']   ?? '',
      })
      setNotifs({
        email:    s['notif_email']    === 'true',
        sms:      s['notif_sms']      === 'true',
        whatsapp: s['notif_whatsapp'] === 'true',
      })
    }).catch(() => {})
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await apiClient.put('/admin/settings', {
        settings: {
          lab_name:       lab.name,
          lab_address:    lab.address,
          lab_phone:      lab.phone,
          lab_email:      lab.email,
          lab_siret:      lab.siret,
          notif_email:    String(notifs.email),
          notif_sms:      String(notifs.sms),
          notif_whatsapp: String(notifs.whatsapp),
        }
      })
      toast.success('Paramètres enregistrés')
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch { /* interceptor */ } finally { setSaving(false) }
  }

  const setL = (k: keyof typeof lab) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setLab(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Paramètres système</h1>
        <p className="text-gray-500 mt-1">Configuration générale de la plateforme</p>
      </div>

      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-2xl p-4 flex items-center gap-3">
          <CheckCircle2 size={18} className="text-green-600" />
          <p className="text-green-800 font-medium text-sm">Paramètres enregistrés avec succès.</p>
        </motion.div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Building2 size={18} /> Informations du laboratoire</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Input label="Nom du laboratoire" value={lab.name} onChange={setL('name')} />
            <Input label="Email" type="email" value={lab.email} onChange={setL('email')} />
            <Input label="Téléphone" value={lab.phone} onChange={setL('phone')} />
            <Input label="N° RC / SIRET" value={lab.siret} onChange={setL('siret')} />
            <div className="col-span-2">
              <Input label="Adresse" value={lab.address} onChange={setL('address')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Bell size={18} /> Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: 'email' as const, label: 'Notifications par email', desc: 'Envoi automatique de résultats et confirmations par email' },
              { key: 'sms' as const, label: 'Notifications par SMS', desc: 'Alertes SMS pour les résultats prêts' },
              { key: 'whatsapp' as const, label: 'Notifications WhatsApp', desc: 'Messages WhatsApp Business (nécessite une intégration)' },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between p-4 bg-warm-50 rounded-xl">
                <div>
                  <p className="font-medium text-navy text-sm">{n.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{n.desc}</p>
                </div>
                <button type="button" onClick={() => setNotifs(p => ({ ...p, [n.key]: !p[n.key] }))}
                  className={`relative w-11 h-6 rounded-full transition-colors ${notifs[n.key] ? 'bg-teal-500' : 'bg-gray-300'}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${notifs[n.key] ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Globe size={18} /> Langue et localisation</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-navy mb-1.5">Langue par défaut</label>
              <select className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 outline-none text-sm bg-white">
                <option value="fr">Français</option>
                <option value="ar">Arabe</option>
                <option value="en">Anglais</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-navy mb-1.5">Devise</label>
              <select className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 outline-none text-sm bg-white">
                <option>MAD — Dirham marocain</option>
                <option>EUR — Euro</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving} className="flex items-center gap-2">
            {saving ? <Loader size={20} /> : <Save size={16} />}
            Enregistrer les paramètres
          </Button>
        </div>
      </form>
    </div>
  )
}
