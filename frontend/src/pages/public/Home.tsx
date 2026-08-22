import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  FlaskConical,
  HeartPulse,
  ShieldCheck,
  ClipboardList,
  Clock,
  Star,
  ChevronRight,
  Microscope,
  Dna,
  Activity,
  Users,
  Award,
  CheckCircle2,
  ArrowRight,
  Phone,
  MapPin,
  Sparkles,
  TrendingUp,
  Lock,
  Globe,
  Zap,
  MessageSquare,
} from 'lucide-react'

/* ─── Animation helpers ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
}

const scaleUp = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'backOut' },
  }),
}

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.section>
  )
}

/* ─── Data ──────────────────────────────────────────────────── */
const stats = [
  { value: '50 000+', label: 'Patients servis', icon: Users },
  { value: '200+', label: 'Analyses disponibles', icon: FlaskConical },
  { value: '24h', label: 'Résultats rapides', icon: Clock },
  { value: '15 ans', label: "D'expérience", icon: Award },
]

const services = [
  {
    icon: Microscope,
    title: 'Biologie Clinique',
    desc: 'Hémogramme, glycémie, bilan rénal & hépatique avec résultats en 24h.',
    color: 'from-teal-500/20 to-teal-500/5',
    accent: '#00C9A7',
  },
  {
    icon: Dna,
    title: 'Génétique & PCR',
    desc: 'Diagnostics moléculaires, tests PCR et analyses génomiques de pointe.',
    color: 'from-blue-500/20 to-blue-500/5',
    accent: '#3B82F6',
  },
  {
    icon: HeartPulse,
    title: 'Cardiologie',
    desc: 'Marqueurs cardiaques, troponines, BNP — suivi précis de votre santé cardiaque.',
    color: 'from-rose-500/20 to-rose-500/5',
    accent: '#F43F5E',
  },
  {
    icon: Activity,
    title: 'Hormonologie',
    desc: 'Thyroïde, hormones sexuelles, surrénales — bilan hormonal complet.',
    color: 'from-violet-500/20 to-violet-500/5',
    accent: '#8B5CF6',
  },
  {
    icon: ShieldCheck,
    title: 'Immunologie',
    desc: 'Sérologies, auto-immunité, allergies et déficits immunitaires.',
    color: 'from-amber-500/20 to-amber-500/5',
    accent: '#F59E0B',
  },
  {
    icon: ClipboardList,
    title: 'Bilans Complets',
    desc: 'Packages personnalisés : bilan santé, sportif, pré-opératoire et plus.',
    color: 'from-emerald-500/20 to-emerald-500/5',
    accent: '#10B981',
  },
]

const features = [
  { icon: Zap, title: 'Résultats instantanés', desc: 'Recevez vos résultats directement sur votre espace patient sécurisé.' },
  { icon: Lock, title: 'Données 100% sécurisées', desc: 'Chiffrement de bout en bout conforme RGPD & normes ISO 15189.' },
  { icon: Globe, title: 'Multilingue FR/AR/EN', desc: 'Interface disponible en français, arabe et anglais avec support RTL.' },
  { icon: MessageSquare, title: 'Notifications WhatsApp', desc: 'Rappels de RDV et résultats envoyés directement sur WhatsApp.' },
  { icon: TrendingUp, title: 'Suivi longitudinal', desc: "Visualisez l'évolution de vos marqueurs biologiques sur des graphiques interactifs." },
  { icon: Sparkles, title: 'IA diagnostique', desc: "Interprétation assistée par GPT-4 pour une meilleure compréhension de vos résultats." },
]

const testimonials = [
  {
    name: 'Dr. Karim Benali',
    role: 'Médecin généraliste, Casablanca',
    text: "MedLab Maroc a transformé ma pratique. Les résultats arrivent en 24h avec des commentaires clairs. Mes patients adorent l'interface.",
    rating: 5,
    avatar: 'KB',
  },
  {
    name: 'Fatima Zahra E.',
    role: 'Patiente, Rabat',
    text: "Prise en charge impeccable. J'ai reçu mes résultats directement sur WhatsApp. L'espace patient est très intuitif.",
    rating: 5,
    avatar: 'FZ',
  },
  {
    name: 'Prof. Hassan Ouali',
    role: 'Endocrinologue, Marrakech',
    text: "La qualité analytique est irréprochable. Les bilans hormonaux sont traités par des biologistes experts. Je recommande vivement.",
    rating: 5,
    avatar: 'HO',
  },
]

const steps = [
  { num: '01', title: 'Prenez rendez-vous', desc: 'En ligne, par téléphone ou directement au laboratoire — 7j/7.' },
  { num: '02', title: 'Déposez votre prélèvement', desc: "À domicile sur demande ou dans l'un de nos centres." },
  { num: '03', title: 'Recevez vos résultats', desc: 'Notification WhatsApp / email et accès sécurisé 24h après.' },
  { num: '04', title: 'Suivi médical', desc: 'Partagez directement avec votre médecin depuis votre espace.' },
]

/* ─── Component ─────────────────────────────────────────────── */
export default function Home() {
  return (
    <div className="overflow-hidden">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <div className="relative min-h-screen flex items-center bg-navy overflow-hidden">
        {/* Background grid */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(0,201,167,0.15) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0,201,167,0.15) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #00C9A7 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }} />

        <div className="relative container mx-auto px-6 lg:px-12 py-32 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <Sparkles size={14} />
              Laboratoire certifié ISO 15189
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              Vos analyses,{' '}
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #00C9A7, #3B82F6)' }}>
                une clarté
              </span>{' '}
              absolue
            </motion.h1>

            <motion.p variants={fadeUp} className="text-lg text-navy-200 leading-relaxed mb-10 max-w-lg">
              MedLab Maroc combine expertise biologique et technologie de pointe pour vous offrir
              des résultats fiables, rapides et compréhensibles — directement sur votre smartphone.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-navy transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                style={{ background: 'linear-gradient(135deg, #00C9A7, #00A186)' }}
              >
                Créer un compte
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-white border border-white/20 hover:bg-white/10 transition-all duration-300"
              >
                Nos analyses
                <ChevronRight size={18} />
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {['KB', 'FZ', 'HO', 'MA'].map((init, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-navy flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: `hsl(${i * 60 + 160}, 60%, 40%)` }}>
                    {init}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-teal-400 mb-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-navy-200 text-sm">+50 000 patients satisfaits</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex relative justify-center items-center"
          >
            <div className="relative w-full max-w-md">
              {/* Main card */}
              <div className="glass-dark rounded-3xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(0,201,167,0.15)' }}>
                    <FlaskConical size={24} className="text-teal-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Résultat disponible</p>
                    <p className="text-navy-300 text-sm">Hémogramme complet (NFS)</p>
                  </div>
                  <span className="ml-auto text-xs px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 font-medium">Normal</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Globules rouges', val: '4.8 M/µL', ok: true },
                    { label: 'Hémoglobine', val: '14.2 g/dL', ok: true },
                    { label: 'Leucocytes', val: '7.1 G/L', ok: true },
                    { label: 'Plaquettes', val: '285 G/L', ok: true },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <span className="text-navy-300 text-sm">{r.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-white text-sm font-medium">{r.val}</span>
                        <CheckCircle2 size={14} className="text-teal-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge — top right */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -top-5 -right-5 glass-dark rounded-2xl p-4 border border-white/10 flex items-center gap-3"
              >
                <Clock size={18} className="text-teal-400" />
                <div>
                  <p className="text-white text-xs font-semibold">Délai moyen</p>
                  <p className="text-teal-400 text-lg font-bold">24h</p>
                </div>
              </motion.div>

              {/* Floating badge — bottom left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-5 -left-5 glass-dark rounded-2xl p-4 border border-white/10 flex items-center gap-3"
              >
                <ShieldCheck size={18} className="text-emerald-400" />
                <div>
                  <p className="text-white text-xs font-semibold">Accréditation</p>
                  <p className="text-emerald-400 text-sm font-bold">ISO 15189</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 80 800 0 400 40C200 60 0 40 0 40V80Z" fill="#F8F7F4" />
          </svg>
        </div>
      </div>

      {/* ── STATS ────────────────────────────────────────────── */}
      <Section className="py-16 bg-warm">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={scaleUp}
                className="group bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-warm-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <s.icon size={24} className="text-teal-600" />
                </div>
                <p className="text-3xl font-display font-bold text-navy mb-1">{s.value}</p>
                <p className="text-navy-400 text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <Section className="py-24 bg-warm">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">
              Nos spécialités
            </span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy mb-4">
              Des analyses pour chaque besoin
            </h2>
            <p className="text-navy-400 max-w-2xl mx-auto text-lg">
              De la biologie de routine aux examens spécialisés, notre plateau technique couvre
              l'ensemble du spectre diagnostique.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="group bg-white rounded-3xl p-8 border border-warm-300 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <svc.icon size={24} style={{ color: svc.accent }} />
                </div>
                <h3 className="text-xl font-display font-bold text-navy mb-3">{svc.title}</h3>
                <p className="text-navy-400 text-sm leading-relaxed mb-5">{svc.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: svc.accent }}>
                  En savoir plus <ChevronRight size={14} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <Section className="py-24 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(0,201,167,0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0,201,167,0.3) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        <div className="relative container mx-auto px-6 lg:px-12">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-400 text-sm font-semibold mb-4">
              Simple & rapide
            </span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-white mb-4">
              Comment ça marche ?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-full h-px border-t-2 border-dashed border-teal-500/20" />
                )}
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-3xl mb-6 font-display font-bold text-2xl text-teal-400 border border-teal-500/20"
                  style={{ background: 'rgba(0,201,167,0.08)' }}>
                  {step.num}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-3">{step.title}</h3>
                <p className="text-navy-300 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <Section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">
                Plateforme digitale
              </span>
              <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy mb-6">
                La santé numérique,{' '}
                <span className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #00C9A7, #3B82F6)' }}>
                  à portée de main
                </span>
              </h2>
              <p className="text-navy-400 text-lg leading-relaxed mb-8">
                Notre espace patient sécurisé centralise vos résultats, vos rendez-vous et votre
                historique médical dans une interface moderne et intuitive.
              </p>
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ background: 'linear-gradient(135deg, #00C9A7, #00A186)' }}
              >
                Commencer gratuitement
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  className="group bg-warm rounded-2xl p-6 border border-warm-300 hover:border-teal-200 hover:bg-teal-50/50 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <f.icon size={20} className="text-teal-600" />
                  </div>
                  <h4 className="font-display font-bold text-navy mb-2 text-base">{f.title}</h4>
                  <p className="text-navy-400 text-xs leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      <Section className="py-24 bg-warm">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">
              Témoignages
            </span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-navy mb-4">
              Ils nous font confiance
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className="bg-white rounded-3xl p-8 border border-warm-300 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex text-amber-400 mb-5">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-navy-600 leading-relaxed mb-7 text-sm italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #00C9A7, #3B82F6)' }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-navy text-sm">{t.name}</p>
                    <p className="text-navy-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA BAND ─────────────────────────────────────────── */}
      <Section className="py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            variants={scaleUp}
            className="relative rounded-[2.5rem] overflow-hidden p-12 lg:p-20 text-center"
            style={{ background: 'linear-gradient(135deg, #0A1628 0%, #1A3769 60%, #0A2240 100%)' }}
          >
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
              style={{ background: 'radial-gradient(circle, #00C9A7, transparent 70%)' }} />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, #3B82F6, transparent 70%)' }} />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
                <Sparkles size={14} />
                Résultats en 24h
              </div>
              <h2 className="text-4xl lg:text-6xl font-display font-bold text-white mb-6">
                Prenez soin de vous,{' '}
                <span className="text-transparent bg-clip-text"
                  style={{ backgroundImage: 'linear-gradient(135deg, #00C9A7, #66E7CF)' }}>
                  dès aujourd'hui
                </span>
              </h2>
              <p className="text-navy-200 text-xl mb-10 max-w-2xl mx-auto">
                Rejoignez +50 000 patients qui font confiance à MedLab Maroc pour leurs analyses médicales.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/register"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-navy transition-all duration-300 hover:scale-105 hover:shadow-2xl text-lg"
                  style={{ background: 'linear-gradient(135deg, #00C9A7, #00A186)' }}
                >
                  Créer mon espace patient
                  <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white border border-white/20 hover:bg-white/10 transition-all duration-300 text-lg"
                >
                  <Phone size={18} />
                  Nous contacter
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* ── CONTACT STRIP ────────────────────────────────────── */}
      <Section className="py-12 bg-navy-800 bg-navy border-t border-white/5">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div variants={fadeIn} className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="MedLab Maroc" 
                className="h-10 w-10 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span className="text-white font-display font-bold text-xl">MedLab Maroc</span>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-wrap gap-8 text-navy-300 text-sm">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-teal-400" />
                +212 5XX-XXX-XXX
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-teal-400" />
                Casablanca, Rabat, Marrakech
              </span>
              <span className="flex items-center gap-2">
                <Clock size={14} className="text-teal-400" />
                Lun–Sam : 7h30 – 19h00
              </span>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-teal-500/30 text-teal-400 hover:bg-teal-500/10 transition-colors"
              >
                Prendre RDV <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>

    </div>
  )
}
