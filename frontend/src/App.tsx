import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from './stores/authStore'

import PublicLayout from './components/layout/PublicLayout'
import AuthLayout from './components/layout/AuthLayout'
import DashboardLayout from './components/layout/DashboardLayout'

import Home from './pages/public/Home'
import Services from './pages/public/Services'
import About from './pages/public/About'
import Pricing from './pages/public/Pricing'
import Contact from './pages/public/Contact'
import Blog from './pages/public/Blog'
import BlogPost from './pages/public/BlogPost'
import FAQ from './pages/public/FAQ'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import VerifyOTP from './pages/auth/VerifyOTP'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import GoogleCallback from './pages/auth/GoogleCallback'

import PatientDashboard from './pages/patient/Dashboard'
import PatientAppointments from './pages/patient/Appointments'
import PatientResults from './pages/patient/Results'
import PatientResultDetail from './pages/patient/ResultDetail'
import PatientInvoices from './pages/patient/Invoices'
import PatientProfile from './pages/patient/Profile'

import DoctorDashboard from './pages/doctor/Dashboard'
import DoctorPrescriptions from './pages/doctor/Prescriptions'
import DoctorPatients from './pages/doctor/Patients'

import LabDashboard from './pages/lab/Dashboard'
import LabReception from './pages/lab/Reception'
import LabSamples from './pages/lab/Samples'
import LabValidation from './pages/lab/Validation'
import LabRoutes from './pages/lab/Routes'

import AdminDashboard from './pages/admin/Dashboard'
import AdminUsers from './pages/admin/Users'
import AdminRoles from './pages/admin/Roles'
import AdminAppointments from './pages/admin/Appointments'
import AdminTests from './pages/admin/Tests'
import AdminInvoices from './pages/admin/Invoices'
import AdminAnalytics from './pages/admin/Analytics'
import AdminAuditLogs from './pages/admin/AuditLogs'
import AdminSettings from './pages/admin/Settings'
import AdminContactMessages from './pages/admin/ContactMessages'

import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './pages/NotFound'

function App() {
  const { i18n } = useTranslation()
  const { checkAuth } = useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/faq" element={<FAQ />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/auth/google/callback" element={<GoogleCallback />} />
      </Route>

      {/* Patient Routes */}
      <Route
        path="/patient"
        element={
          <ProtectedRoute roles={['patient']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<PatientDashboard />} />
        <Route path="appointments" element={<PatientAppointments />} />
        <Route path="results" element={<PatientResults />} />
        <Route path="results/:id" element={<PatientResultDetail />} />
        <Route path="invoices" element={<PatientInvoices />} />
        <Route path="profile" element={<PatientProfile />} />
      </Route>

      {/* Doctor Routes */}
      <Route
        path="/doctor"
        element={
          <ProtectedRoute roles={['doctor']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DoctorDashboard />} />
        <Route path="prescriptions" element={<DoctorPrescriptions />} />
        <Route path="patients" element={<DoctorPatients />} />
      </Route>

      {/* Lab Staff Routes */}
      <Route
        path="/lab"
        element={
          <ProtectedRoute roles={['technician', 'biologist', 'receptionist', 'nurse']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<LabDashboard />} />
        <Route path="reception" element={<LabReception />} />
        <Route path="samples" element={<LabSamples />} />
        <Route path="validation" element={<LabValidation />} />
        <Route path="routes" element={<LabRoutes />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin', 'super_admin']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="roles" element={<AdminRoles />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="tests" element={<AdminTests />} />
        <Route path="invoices" element={<AdminInvoices />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="audit-logs" element={<AdminAuditLogs />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="contact-messages" element={<AdminContactMessages />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
