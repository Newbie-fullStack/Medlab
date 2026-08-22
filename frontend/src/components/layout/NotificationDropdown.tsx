import { useState, useRef, useEffect } from 'react'
import { Bell, Check, Calendar, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { useNotifications } from '@/hooks/useNotifications'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'

interface Notification {
  id: number
  type: string
  title: string
  message: string
  data?: {
    patient_name?: string
    type?: string
    appointment_id?: number
  }
  read_at: string | null
  created_at: string
}

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false)
  const { notifications, unreadCount, markAsRead, markAllRead } = useNotifications()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getIcon = (type: string) => {
    switch (type) {
      case 'new_appointment':
        return <Calendar className="w-5 h-5 text-teal-500" />
      default:
        return <Bell className="w-5 h-5 text-slate-400" />
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="relative text-navy hover:text-teal transition-colors p-2 rounded-lg hover:bg-slate-100"
      >
        <Bell className="h-6 w-6" />
        {unreadCount > 0 && (
          <Badge
            variant="danger"
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </Badge>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-navy to-teal">
              <h3 className="font-semibold text-white">Notifications</h3>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-xs text-white/80 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <Check className="w-3 h-3" />
                    Tout marquer lu
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="py-12 text-center">
                  <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">Aucune notification</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer ${
                      !notification.read_at ? 'bg-teal-50/30' : ''
                    }`}
                    onClick={() => {
                      if (!notification.read_at) {
                        markAsRead(notification.id)
                      }
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">{getIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 text-sm">
                          {notification.title}
                        </p>
                        <p className="text-slate-600 text-sm mt-0.5 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-slate-400 text-xs mt-1">
                          {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true, locale: fr })}
                        </p>
                        
                        {/* Appointment details if applicable */}
                        {notification.data?.patient_name && (
                          <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                            <span className="font-medium">Patient:</span>
                            {notification.data.patient_name}
                            <span className="mx-1">•</span>
                            <span className={notification.data.type === 'home' ? 'text-orange-500' : 'text-teal-600'}>
                              {notification.data.type === 'home' ? 'À domicile' : 'Au laboratoire'}
                            </span>
                          </div>
                        )}
                      </div>
                      {!notification.read_at && (
                        <span className="w-2 h-2 bg-teal-500 rounded-full flex-shrink-0 mt-1.5" />
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="px-4 py-2 border-t border-slate-100 bg-slate-50 text-center">
                <button
                  onClick={() => setOpen(false)}
                  className="text-sm text-slate-600 hover:text-navy transition-colors"
                >
                  Fermer
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

