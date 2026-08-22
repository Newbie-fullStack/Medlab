import { useState } from 'react'
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useNotificationStore } from '@/stores/notificationStore'
import NotificationDropdown from './NotificationDropdown'
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Receipt,
  User,
  Bell,
  LogOut,
  Menu,
  X,
  Users,
  FlaskConical,
  CheckSquare,
  MapPin,
  ClipboardList,
  ClipboardCheck,
  TrendingUp,
  Settings,
  Mail,
  Shield,
} from 'lucide-react'

// Extended nav items with role filtering
const getNavItems = (role: string, userRoles: string[]) => {
  const baseItems = navByRole[role as keyof typeof navByRole] ?? navByRole.patient
  
  // Add Validation for biologists
  if (userRoles.includes('biologist')) {
    const labItems = baseItems.filter((item: any) => item.to !== '/lab/validation')
    return [
      ...labItems,
      { to: '/lab/validation', icon: CheckSquare, label: 'Validation' }
    ]
  }
  
  return baseItems
}
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import type { Role } from '@/types'

type NavItem = { to: string; icon: React.ElementType; label: string }

const labRoles: Role[] = ['technician', 'biologist', 'receptionist', 'nurse']

function getPrimarySection(roles: Role[]): string {
  if (roles.includes('admin') || roles.includes('super_admin')) return 'admin'
  if (roles.includes('doctor')) return 'doctor'
  if (roles.some(r => labRoles.includes(r))) return 'lab'
  return 'patient'
}

const navByRole: Record<string, NavItem[]> = {
  patient: [
    { to: '/patient', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/patient/appointments', icon: Calendar, label: 'Rendez-vous' },
    { to: '/patient/results', icon: FileText, label: 'Résultats' },
    { to: '/patient/invoices', icon: Receipt, label: 'Factures' },
    { to: '/patient/profile', icon: User, label: 'Mon profil' },
  ],
  doctor: [
    { to: '/doctor', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/doctor/patients', icon: Users, label: 'Mes patients' },
    { to: '/doctor/prescriptions', icon: ClipboardList, label: 'Prescriptions' },
  ],
  lab: [
    { to: '/lab', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/lab/reception', icon: ClipboardCheck, label: 'Réception RDV' },
    { to: '/lab/samples', icon: FlaskConical, label: 'Échantillons' },
    { to: '/lab/routes', icon: MapPin, label: 'Tournées domicile' },
  ],
  admin: [
    { to: '/admin', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/admin/users', icon: Users, label: 'Utilisateurs' },
    { to: '/admin/roles', icon: Shield, label: 'Rôles & Permissions' },
    { to: '/admin/appointments', icon: Calendar, label: 'Rendez-vous' },
    { to: '/admin/tests', icon: FlaskConical, label: 'Catalogue analyses' },
    { to: '/admin/invoices', icon: Receipt, label: 'Factures' },
    { to: '/admin/analytics', icon: TrendingUp, label: 'Analytiques' },
    { to: '/admin/audit-logs', icon: FileText, label: 'Journal d\'audit' },
    { to: '/admin/contact-messages', icon: Mail, label: 'Messages contact' },
    { to: '/admin/settings', icon: Settings, label: 'Paramètres' },
  ],
}

const roleBadgeStyle: Record<string, string> = {
  patient: 'bg-teal-100 text-teal-700',
  doctor: 'bg-blue-100 text-blue-700',
  lab: 'bg-violet-100 text-violet-700',
  admin: 'bg-red-100 text-red-700',
}

const roleLabel: Record<string, string> = {
  patient: 'Patient',
  doctor: 'Médecin',
  lab: 'Laboratoire',
  admin: 'Admin',
}

export default function DashboardLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, clearAuth } = useAuthStore()
  const { unreadCount } = useNotificationStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const role = getPrimarySection(user?.roles ?? [])
  const navItems = getNavItems(role, user?.roles ?? [])

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  const isActive = (to: string) =>
    to === `/${role}` ? location.pathname === to : location.pathname.startsWith(to)

  return (
    <div className="min-h-screen bg-warm">
      {/* Top Navigation */}
      <nav className="bg-white border-b border-warm-400 sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-navy hover:text-teal transition-colors"
            >
              {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            <div className="flex items-center space-x-2">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-navy to-teal flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">ML</span>
              </div>
              <span className="font-display font-bold text-xl text-navy hidden sm:block">
                MedLab Maroc
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <NotificationDropdown />

              <div className="flex items-center space-x-3">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-navy">{user?.name}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roleBadgeStyle[role]}`}>
                    {roleLabel[role]}
                  </span>
                </div>
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Se déconnecter">
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static inset-y-0 left-0 z-20 w-64 bg-white border-r border-warm-400 transform transition-transform duration-200 ease-in-out flex flex-col
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}
        >
          {/* Role header */}
          <div className="px-5 pt-6 pb-4 mt-16 lg:mt-0 border-b border-warm-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {user?.name?.split(' ').map((n: string) => n[0]).join('').slice(0, 2) ?? 'U'}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-navy text-sm truncate">{user?.name ?? 'Utilisateur'}</p>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roleBadgeStyle[role]}`}>
                  {roleLabel[role]}
                </span>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1 flex-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
                  isActive(item.to)
                    ? 'bg-gradient-to-r from-navy to-teal text-white shadow-sm'
                    : 'text-navy hover:bg-teal-50 hover:text-teal'
                }`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t border-warm-200">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              Se déconnecter
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          <Outlet />
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
