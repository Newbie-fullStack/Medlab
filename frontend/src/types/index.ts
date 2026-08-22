export type Role = 'patient' | 'doctor' | 'technician' | 'biologist' | 'receptionist' | 'nurse' | 'admin' | 'super_admin'

export type Gender = 'male' | 'female'

export type InsuranceType = 'none' | 'cnops' | 'cnss' | 'cmim' | 'rma' | 'saham' | 'axa' | 'atlanta' | 'wafa' | 'other'

export type AppointmentType = 'lab' | 'home'

export type AppointmentStatus = 'pending' | 'confirmed' | 'collected' | 'processing' | 'ready' | 'cancelled'

export type SampleStatus = 'pending' | 'received' | 'in_analysis' | 'completed' | 'rejected'

export type ResultStatus = 'pending' | 'tech_validated' | 'bio_validated'

export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'insurance_pending' | 'insurance_approved' | 'insurance_rejected'

export type PaymentMethod = 'cash' | 'card' | 'cmi' | 'bank_transfer' | 'insurance' | 'mixed'

export interface User {
  id: number
  name: string
  email: string
  phone: string
  cin?: string
  dob?: string
  gender?: Gender
  address?: string
  city?: string
  postal_code?: string
  avatar?: string
  is_verified: boolean
  email_verified_at?: string
  phone_verified_at?: string
  two_factor_enabled: boolean
  locale: string
  roles: Role[]
  permissions: string[]
  created_at: string
  updated_at: string
}

export interface Patient {
  id: number
  user_id: number
  user?: User
  insurance_type: InsuranceType
  insurance_number?: string
  insurance_card_path?: string
  insurance_coverage_percentage: number
  medical_history?: string
  allergies?: string
  current_medications?: string
  emergency_contact_name?: string
  emergency_contact_phone?: string
  sms_notifications: boolean
  whatsapp_notifications: boolean
  email_notifications: boolean
  created_at: string
  updated_at: string
}

export interface FamilyMember {
  id: number
  patient_id: number
  name: string
  cin: string
  dob: string
  gender: Gender
  relationship: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface Doctor {
  id: number
  user_id: number
  user?: User
  inpe_number: string
  specialty: string
  clinic_name?: string
  clinic_address?: string
  clinic_phone?: string
  is_verified: boolean
  verified_at?: string
  created_at: string
  updated_at: string
}

export interface TestCategory {
  id: number
  name_fr: string
  name_ar: string
  name_en?: string
  code: string
  description_fr?: string
  description_ar?: string
  description_en?: string
  icon?: string
  order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Test {
  id: number
  category_id: number
  category?: TestCategory
  code: string
  name_fr: string
  name_ar: string
  name_en?: string
  description_fr?: string
  description_ar?: string
  description_en?: string
  preparation_fr?: string
  preparation_ar?: string
  preparation_en?: string
  price: number
  turnaround_hours: number
  sample_type?: string
  sample_volume?: string
  container_type?: string
  requires_fasting: boolean
  is_active: boolean
  is_urgent_available: boolean
  urgent_price?: number
  urgent_turnaround_hours?: number
  created_at: string
  updated_at: string
}

export interface TestReferenceRange {
  id: number
  test_id: number
  gender: 'male' | 'female' | 'both'
  age_min: number
  age_max: number
  min_value?: string
  max_value?: string
  unit: string
  critical_low?: string
  critical_high?: string
  interpretation_fr?: string
  interpretation_ar?: string
  created_at: string
  updated_at: string
}

export interface Appointment {
  id: number
  patient_id: number
  patient?: Patient
  family_member_id?: number
  family_member?: FamilyMember
  type: AppointmentType
  slot_datetime: string
  status: AppointmentStatus
  address?: string
  latitude?: number
  longitude?: number
  prescription_path?: string
  notes?: string
  special_instructions?: string
  nurse_id?: number
  nurse?: User
  confirmed_at?: string
  collected_at?: string
  cancelled_at?: string
  cancellation_reason?: string
  created_at: string
  updated_at: string
}

export interface Sample {
  id: number
  appointment_id: number
  appointment?: Appointment
  barcode: string
  status: SampleStatus
  collected_at?: string
  received_at?: string
  completed_at?: string
  collected_by?: number
  received_by?: number
  rejection_reason?: string
  rejection_notes?: string
  created_at: string
  updated_at: string
}

export interface Order {
  id: number
  order_number: string
  appointment_id: number
  appointment?: Appointment
  patient_id: number
  patient?: Patient
  doctor_id?: number
  doctor?: Doctor
  total_price: number
  insurance_coverage: number
  patient_amount: number
  status: string
  is_urgent: boolean
  urgent_reason?: string
  items?: OrderItem[]
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: number
  order_id: number
  test_id?: number
  test?: Test
  panel_id?: number
  item_type: string
  item_name: string
  price: number
  is_urgent: boolean
  result?: Result
  created_at: string
  updated_at: string
}

export interface Result {
  id: number
  order_item_id: number
  order_item?: OrderItem
  sample_id: number
  sample?: Sample
  test_id: number
  test?: Test
  value?: string
  unit?: string
  status: ResultStatus
  is_abnormal: boolean
  is_critical: boolean
  comment?: string
  tech_id?: number
  bio_id?: number
  tech_validated_at?: string
  bio_validated_at?: string
  previous_value?: string
  delta_percentage?: number
  delta_check_flagged: boolean
  reference_range?: TestReferenceRange
  created_at: string
  updated_at: string
}

export interface ResultReport {
  id: number
  order_id: number
  order?: Order
  pdf_path: string
  qr_token: string
  share_token?: string
  share_expires_at?: string
  language: string
  signed_by?: number
  signed_at?: string
  download_count: number
  last_downloaded_at?: string
  created_at: string
  updated_at: string
}

export interface Invoice {
  id: number
  invoice_number: string
  order_id: number
  order?: Order
  patient_id: number
  patient?: Patient
  amount: number
  paid_amount: number
  insurance_amount: number
  payment_method?: PaymentMethod
  payment_status: PaymentStatus
  cmi_transaction_id?: string
  payment_details?: string
  paid_at?: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: number
  user_id: number
  type: string
  title: string
  body: string
  data?: Record<string, unknown>
  channel: string
  sent: boolean
  sent_at?: string
  read_at?: string
  created_at: string
  updated_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number
  to: number
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  password_confirmation: string
  cin?: string
  dob?: string
  gender?: Gender
  address?: string
  city?: string
}

export interface OTPVerification {
  identifier: string
  otp: string
  type: 'email' | 'phone'
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}
