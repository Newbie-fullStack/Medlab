import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Users, Plus, Edit2, Trash2, Check } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/api/client'
import { toast } from 'react-hot-toast'

interface Role {
  id: number
  name: string
  display_name: string
  description?: string
  permissions: string[]
  users_count: number
}

const allPermissions = [
  { category: 'Général', permissions: ['view_dashboard', 'edit_profile', 'view_reports'] },
  { category: 'Utilisateurs', permissions: ['users_view', 'users_create', 'users_edit', 'users_delete'] },
  { category: 'Rendez-vous', permissions: ['appointments_view', 'appointments_manage', 'appointments_confirm'] },
  { category: 'Résultats', permissions: ['results_view', 'results_enter', 'results_validate'] },
  { category: 'Factures', permissions: ['invoices_view', 'invoices_create', 'invoices_manage'] },
  { category: 'Admin', permissions: ['admin_access', 'settings_manage', 'audit_view'] },
]

export default function AdminRoles() {
  const [showModal, setShowModal] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    display_name: '',
    description: '',
    permissions: [] as string[],
  })
  
  const { data: rolesData, refetch } = useApi<{ data: Role[] }>('/admin/roles?with_permissions=true')
  const roles = rolesData?.data || []

  const handleSave = async () => {
    try {
      if (editingRole) {
        await apiClient.put(`/admin/roles/${editingRole.id}`, formData)
        toast.success('Rôle mis à jour')
      } else {
        await apiClient.post('/admin/roles', formData)
        toast.success('Rôle créé')
      }
      setShowModal(false)
      setEditingRole(null)
      setFormData({ name: '', display_name: '', description: '', permissions: [] })
      refetch()
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde')
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Supprimer ce rôle ?')) return
    try {
      await apiClient.delete(`/admin/roles/${id}`)
      toast.success('Rôle supprimé')
      refetch()
    } catch (error) {
      toast.error('Erreur lors de la suppression')
    }
  }

  const togglePermission = (perm: string) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(perm)
        ? prev.permissions.filter((p) => p !== perm)
        : [...prev.permissions, perm],
    }))
  }

  const startEdit = (role: Role) => {
    setEditingRole(role)
    setFormData({
      name: role.name,
      display_name: role.display_name,
      description: role.description || '',
      permissions: role.permissions || [],
    })
    setShowModal(true)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-navy">Rôles et Permissions</h1>
          <p className="text-gray-500 mt-1">Gestion des accès utilisateurs</p>
        </div>
        <Button onClick={() => setShowModal(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Nouveau rôle
        </Button>
      </div>

      {/* Roles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => (
          <motion.div key={role.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-navy to-teal">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{role.display_name}</CardTitle>
                      <p className="text-xs text-slate-500 font-mono">{role.name}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => startEdit(role)}
                      className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(role.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 mb-4">{role.description}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Users className="w-4 h-4" />
                  {role.users_count} utilisateur{role.users_count !== 1 ? 's' : ''}
                </div>
                <div className="mt-4 flex flex-wrap gap-1">
                  {role.permissions?.slice(0, 5).map((perm) => (
                    <Badge key={perm} variant="outline" className="text-xs">
                      {perm}
                    </Badge>
                  ))}
                  {role.permissions && role.permissions.length > 5 && (
                    <Badge variant="outline" className="text-xs">
                      +{role.permissions.length - 5}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-navy">
                {editingRole ? 'Modifier le rôle' : 'Nouveau rôle'}
              </h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nom (machine)</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="ex: senior_tech"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nom d'affichage</label>
                <Input
                  value={formData.display_name}
                  onChange={(e) => setFormData({ ...formData, display_name: e.target.value })}
                  placeholder="ex: Technicien Senior"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Description du rôle..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Permissions</label>
                <div className="space-y-4 max-h-64 overflow-y-auto border rounded-lg p-4">
                  {allPermissions.map((group) => (
                    <div key={group.category}>
                      <h4 className="font-medium text-slate-900 mb-2">{group.category}</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {group.permissions.map((perm) => (
                          <label
                            key={perm}
                            className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                          >
                            <div
                              className={`w-5 h-5 rounded border flex items-center justify-center ${
                                formData.permissions.includes(perm)
                                  ? 'bg-teal-500 border-teal-500'
                                  : 'border-slate-300'
                              }`}
                              onClick={() => togglePermission(perm)}
                            >
                              {formData.permissions.includes(perm) && (
                                <Check className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <span className="text-sm text-slate-700">{perm}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowModal(false)}>
                Annuler
              </Button>
              <Button onClick={handleSave}>
                {editingRole ? 'Mettre à jour' : 'Créer'}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
