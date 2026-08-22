import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Search, Trash2, CheckCircle, Archive, Eye, X, MessageSquare, Phone, Calendar, User } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Loader from '@/components/ui/Loader'
import { useApi } from '@/hooks/useApi'
import { apiClient } from '@/api/client'
import toast from 'react-hot-toast'

interface ContactMessage {
  id: number
  name: string
  email: string
  phone: string | null
  subject: string | null
  message: string
  status: 'new' | 'read' | 'replied' | 'archived'
  notes: string | null
  created_at: string
  replied_at: string | null
  replier: { name: string } | null
}

interface MessagePage {
  data: ContactMessage[]
  total: number
  last_page: number
  current_page: number
}

interface Stats {
  new: number
  read: number
  replied: number
  archived: number
  total: number
}

const statusStyle: Record<string, string> = {
  new: 'bg-rose-100 text-rose-700 border-rose-200',
  read: 'bg-blue-100 text-blue-700 border-blue-200',
  replied: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  archived: 'bg-slate-100 text-slate-700 border-slate-200',
}

const statusLabel: Record<string, string> = {
  new: 'Nouveau',
  read: 'Lu',
  replied: 'Répondu',
  archived: 'Archivé',
}

export default function AdminContactMessages() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [page, setPage] = useState(1)
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null)
  const [showDetailModal, setShowDetailModal] = useState(false)
  const [notes, setNotes] = useState('')
  const [acting, setActing] = useState(false)

  const url = `/admin/contact-messages?page=${page}&per_page=15${search ? `&search=${encodeURIComponent(search)}` : ''}${statusFilter !== 'all' ? `&status=${statusFilter}` : ''}`
  const { data, loading, refetch } = useApi<MessagePage>(url, [page, search, statusFilter])

  const { data: stats } = useApi<Stats>('/admin/contact-messages-stats', [])

  const messages = data?.data ?? []
  const totalStr = data?.total ? `${data.total} messages` : '…'

  const openDetail = (msg: ContactMessage) => {
    setSelectedMessage(msg)
    setNotes(msg.notes || '')
    setShowDetailModal(true)
    if (msg.status === 'new') {
      markAsRead(msg.id)
    }
  }

  const markAsRead = async (id: number) => {
    try {
      await apiClient.put(`/admin/contact-messages/${id}`, { status: 'read' })
      refetch()
    } catch (err) {
      console.error(err)
    }
  }

  const updateStatus = async (status: string) => {
    if (!selectedMessage) return
    setActing(true)
    try {
      await apiClient.put(`/admin/contact-messages/${selectedMessage.id}`, { status, notes })
      toast.success(`Message marqué comme ${statusLabel[status]}`)
      refetch()
      setShowDetailModal(false)
      setSelectedMessage(null)
    } catch {
      toast.error('Erreur lors de la mise à jour')
    }
    setActing(false)
  }

  const deleteMessage = async (id: number) => {
    if (!confirm('Supprimer définitivement ce message ?')) return
    try {
      await apiClient.delete(`/admin/contact-messages/${id}`)
      toast.success('Message supprimé')
      refetch()
      setShowDetailModal(false)
      setSelectedMessage(null)
    } catch {
      toast.error('Erreur lors de la suppression')
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold text-navy">Messages de contact</h1>
        <p className="text-navy-400">Gérez les messages envoyés depuis le formulaire de contact</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { key: 'new', label: 'Nouveaux', color: 'bg-rose-500' },
          { key: 'read', label: 'Lus', color: 'bg-blue-500' },
          { key: 'replied', label: 'Répondus', color: 'bg-emerald-500' },
          { key: 'archived', label: 'Archivés', color: 'bg-slate-500' },
        ].map((stat) => (
          <div
            key={stat.key}
            onClick={() => setStatusFilter(stat.key)}
            className={`bg-white rounded-2xl p-4 border cursor-pointer transition-all ${
              statusFilter === stat.key ? 'border-teal-500 ring-2 ring-teal-100' : 'border-warm-300 hover:border-teal-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${stat.color}`} />
              <span className="text-sm text-navy-400">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-navy mt-2">{(stats as any)?.[stat.key] ?? 0}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-warm-300 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-300" size={18} />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par nom, email ou sujet..."
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-xl border border-warm-400 bg-white text-sm focus:border-teal-400 outline-none"
          >
            <option value="all">Tous les statuts</option>
            <option value="new">Nouveau</option>
            <option value="read">Lu</option>
            <option value="replied">Répondu</option>
            <option value="archived">Archivé</option>
          </select>
          {statusFilter !== 'all' && (
            <Button variant="ghost" onClick={() => setStatusFilter('all')}>
              <X size={16} />
            </Button>
          )}
        </div>
      </div>

      {/* Messages List */}
      <div className="bg-white rounded-2xl border border-warm-300 overflow-hidden">
        <div className="p-4 border-b border-warm-300 flex items-center justify-between">
          <span className="text-sm text-navy-400">{totalStr}</span>
        </div>

        {loading ? (
          <div className="p-12 flex justify-center">
            <Loader />
          </div>
        ) : messages.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-4">
              <Mail size={28} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-navy mb-1">Aucun message</h3>
            <p className="text-navy-400 text-sm">Les messages de contact apparaîtront ici</p>
          </div>
        ) : (
          <div className="divide-y divide-warm-300">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => openDetail(msg)}
                className={`p-4 hover:bg-warm-50 cursor-pointer transition-colors ${
                  msg.status === 'new' ? 'bg-rose-50/30' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-navy-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-navy truncate">{msg.name}</span>
                      <Badge variant="outline" className={statusStyle[msg.status]}>
                        {statusLabel[msg.status]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-navy-400 mb-1">
                      <span className="flex items-center gap-1">
                        <Mail size={12} /> {msg.email}
                      </span>
                      {msg.phone && (
                        <span className="flex items-center gap-1">
                          <Phone size={12} /> {msg.phone}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-navy truncate mb-1">
                      <span className="font-medium">{msg.subject || 'Sans sujet'}:</span> {msg.message.slice(0, 80)}
                      {msg.message.length > 80 && '...'}
                    </p>
                    <span className="text-xs text-navy-300 flex items-center gap-1">
                      <Calendar size={10} /> {formatDate(msg.created_at)}
                    </span>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {data && data.last_page > 1 && (
          <div className="p-4 border-t border-warm-300 flex items-center justify-between">
            <Button
              variant="outline"
              disabled={page === 1}
              onClick={() => setPage(p => Math.max(1, p - 1))}
            >
              Précédent
            </Button>
            <span className="text-sm text-navy-400">
              Page {page} / {data.last_page}
            </span>
            <Button
              variant="outline"
              disabled={page === data.last_page}
              onClick={() => setPage(p => Math.min(data.last_page, p + 1))}
            >
              Suivant
            </Button>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {showDetailModal && selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowDetailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-warm-300 flex items-center justify-between sticky top-0 bg-white rounded-t-3xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center">
                    <MessageSquare size={18} className="text-navy" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-navy">Message de {selectedMessage.name}</h2>
                    <Badge variant="outline" className={statusStyle[selectedMessage.status]}>
                      {statusLabel[selectedMessage.status]}
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" onClick={() => setShowDetailModal(false)}>
                  <X size={20} />
                </Button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Contact Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-navy-400 uppercase tracking-wide">Email</label>
                    <p className="text-navy flex items-center gap-2">
                      <Mail size={14} /> {selectedMessage.email}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs text-navy-400 uppercase tracking-wide">Téléphone</label>
                    <p className="text-navy flex items-center gap-2">
                      <Phone size={14} /> {selectedMessage.phone || 'Non renseigné'}
                    </p>
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="text-xs text-navy-400 uppercase tracking-wide">Reçu le</label>
                  <p className="text-navy flex items-center gap-2">
                    <Calendar size={14} /> {formatDate(selectedMessage.created_at)}
                  </p>
                </div>

                {/* Subject & Message */}
                <div>
                  <label className="text-xs text-navy-400 uppercase tracking-wide">Sujet</label>
                  <p className="text-navy font-medium">{selectedMessage.subject || 'Sans sujet'}</p>
                </div>

                <div>
                  <label className="text-xs text-navy-400 uppercase tracking-wide">Message</label>
                  <div className="mt-2 p-4 bg-warm rounded-xl text-navy whitespace-pre-wrap">
                    {selectedMessage.message}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="text-xs text-navy-400 uppercase tracking-wide">Notes internes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    placeholder="Ajouter des notes..."
                    className="mt-2 w-full px-4 py-3 rounded-xl border border-warm-400 focus:border-teal-400 outline-none text-sm resize-none"
                  />
                </div>

                {/* Replied info */}
                {selectedMessage.replied_at && (
                  <div className="p-4 bg-emerald-50 rounded-xl">
                    <p className="text-sm text-emerald-700 flex items-center gap-2">
                      <CheckCircle size={16} />
                      Répondu par {selectedMessage.replier?.name || 'Admin'} le {formatDate(selectedMessage.replied_at)}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-warm-300 flex items-center justify-between sticky bottom-0 bg-white rounded-b-3xl">
                <Button
                  variant="outline"
                  className="text-rose-600 border-rose-200 hover:bg-rose-50"
                  onClick={() => deleteMessage(selectedMessage.id)}
                >
                  <Trash2 size={16} className="mr-2" /> Supprimer
                </Button>

                <div className="flex gap-2">
                  {selectedMessage.status !== 'archived' && (
                    <Button
                      variant="outline"
                      onClick={() => updateStatus('archived')}
                      disabled={acting}
                    >
                      <Archive size={16} className="mr-2" /> Archiver
                    </Button>
                  )}
                  {selectedMessage.status !== 'replied' && (
                    <Button
                      onClick={() => updateStatus('replied')}
                      disabled={acting}
                      className="bg-teal-500 hover:bg-teal-600"
                    >
                      <CheckCircle size={16} className="mr-2" /> Marquer répondu
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
