import { useState, useEffect, useCallback } from 'react'
import { User, Lock, Save } from 'lucide-react'
import Loader from '@/components/ui/Loader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { apiClient } from '@/api/client'
import { useAuthStore } from '@/stores/authStore'
import toast from 'react-hot-toast'

export default function PatientProfile() {
  const { user, updateUser } = useAuthStore()
  const [saving, setSaving]  = useState(false)
  const [savingPwd, setSavingPwd] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', cin: '', dob: '', blood: '', address: '',
  })
  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' })

  useEffect(() => {
    if (!user) return
    apiClient.get<{ success: boolean; data: Record<string, string> }>('/auth/me').then(res => {
      const d = res.data.data as Record<string, string>
      setForm({
        name:    d.name    ?? user.name ?? '',
        email:   d.email   ?? '',
        phone:   d.phone   ?? '',
        cin:     d.cin     ?? '',
        dob:     d.date_of_birth ? d.date_of_birth.substring(0, 10) : '',
        blood:   d.blood_type   ?? '',
        address: d.address ?? '',
      })
    }).catch(() => {})
  }, [user])

  const handleSave = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await apiClient.put('/auth/profile', {
        name:          form.name,
        phone:         form.phone,
        cin:           form.cin,
        date_of_birth: form.dob || undefined,
        blood_type:    form.blood || undefined,
        address:       form.address || undefined,
      })
      updateUser({ name: form.name })
      toast.success('Profil mis à jour')
    } catch { /* interceptor */ } finally { setSaving(false) }
  }, [form, updateUser])

  const handlePwd = useCallback(async () => {
    if (pwd.next !== pwd.confirm) { toast.error('Les mots de passe ne correspondent pas'); return }
    if (pwd.next.length < 8) { toast.error('8 caractères minimum'); return }
    setSavingPwd(true)
    try {
      await apiClient.put('/auth/password', {
        current_password:      pwd.current,
        password:              pwd.next,
        password_confirmation: pwd.confirm,
      })
      toast.success('Mot de passe mis à jour')
      setPwd({ current: '', next: '', confirm: '' })
    } catch { /* interceptor */ } finally { setSavingPwd(false) }
  }, [pwd])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-display font-bold text-navy">Mon profil</h1>
        <p className="text-gray-500 mt-1">Gérez vos informations personnelles</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Avatar */}
        <Card className="lg:col-span-1">
          <CardContent className="p-8 text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-display font-bold text-3xl">
                {form.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U'}
              </span>
            </div>
            <h3 className="font-display font-bold text-navy text-lg">{form.name}</h3>
            <p className="text-gray-500 text-sm">{form.email}</p>
            <div className="mt-4 space-y-2 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Groupe sanguin</span>
                <span className="font-semibold text-navy bg-red-50 px-2 py-0.5 rounded-lg text-red-700">{form.blood}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">CIN</span>
                <span className="font-medium text-navy">{form.cin}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Né(e) le</span>
                <span className="font-medium text-navy">{new Date(form.dob).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><User size={18} /> Informations personnelles</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Nom complet" value={form.name} onChange={set('name')} />
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Date de naissance</label>
                    <input type="date" value={form.dob} onChange={set('dob')} className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Email" type="email" value={form.email} onChange={set('email')} />
                  <Input label="Téléphone" value={form.phone} onChange={set('phone')} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="CIN" value={form.cin} onChange={set('cin')} />
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5">Groupe sanguin</label>
                    <select value={form.blood} onChange={set('blood')} className="w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm bg-white">
                      {['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(b => <option key={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
                <Input label="Adresse" value={form.address} onChange={set('address')} />
                <div className="flex justify-end">
                  <Button type="submit" disabled={saving} className="flex items-center gap-2">
                    {saving ? <Loader size={20} /> : <Save size={16} />} Enregistrer
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Lock size={18} /> Changer le mot de passe</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Input label="Mot de passe actuel" type="password" placeholder="••••••••" value={pwd.current} onChange={e => setPwd(p => ({ ...p, current: e.target.value }))} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Nouveau mot de passe" type="password" placeholder="••••••••" value={pwd.next} onChange={e => setPwd(p => ({ ...p, next: e.target.value }))} />
                  <Input label="Confirmer" type="password" placeholder="••••••••" value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} />
                </div>
                <div className="flex justify-end">
                  <Button variant="secondary" disabled={savingPwd} onClick={handlePwd} className="flex items-center gap-2">
                    {savingPwd ? <Loader size={20} /> : <Lock size={16} />} Mettre à jour
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
