import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Microscope, Dna, HeartPulse, Activity, ShieldCheck, ClipboardList,
  Search, ChevronRight, Clock, CheckCircle2, FlaskConical, Beaker,
  Brain, Baby, Bone,
} from 'lucide-react'

const categories = [
  {
    id: 'biologie',
    icon: Microscope,
    title: 'Biologie Clinique',
    accent: '#00C9A7',
    bg: 'bg-teal-50',
    desc: 'Analyses de routine : hémogramme, ionogramme, bilan rénal, hépatique, lipidique.',
    tests: ['NFS / Hémogramme complet', 'Glycémie à jeun & HbA1c', 'Bilan rénal (créatinine, urée)', 'Bilan hépatique (ASAT, ALAT, GGT)', 'Ionogramme sanguin', 'Bilan lipidique complet'],
    delay: '24h',
  },
  {
    id: 'genetique',
    icon: Dna,
    title: 'Génétique & PCR',
    accent: '#3B82F6',
    bg: 'bg-blue-50',
    desc: "Diagnostics moléculaires avancés, PCR en temps réel, panels génomiques.",
    tests: ['PCR COVID-19 / Grippe / VRS', 'Caryotype standard', 'BRCA1 / BRCA2', 'Pharmacogénomique', 'Diagnostic prénatal non invasif', 'Bilan de thrombophilie moléculaire'],
    delay: '48-72h',
  },
  {
    id: 'cardio',
    icon: HeartPulse,
    title: 'Cardiologie',
    accent: '#F43F5E',
    bg: 'bg-rose-50',
    desc: 'Marqueurs cardiaques haute sensibilité pour diagnostic et suivi.',
    tests: ['Troponine I haute sensibilité', 'BNP / NT-proBNP', 'CRP ultrasensible', 'D-Dimères', 'Homocystéine', 'Lp(a) et Apo B'],
    delay: 'Urgence 2h',
  },
  {
    id: 'hormones',
    icon: Activity,
    title: 'Hormonologie',
    accent: '#8B5CF6',
    bg: 'bg-violet-50',
    desc: 'Bilan hormonal complet : thyroïde, cortisol, axes reproducteurs.',
    tests: ['TSH / T3 / T4 libre', 'Cortisol (8h & 16h)', 'FSH / LH / Estradiol', 'Testostérone totale & libre', 'Prolactine', 'AMH (réserve ovarienne)'],
    delay: '24h',
  },
  {
    id: 'immuno',
    icon: ShieldCheck,
    title: 'Immunologie',
    accent: '#F59E0B',
    bg: 'bg-amber-50',
    desc: 'Auto-immunité, sérologies infectieuses, allergies et déficits immunitaires.',
    tests: ['ANA / Anti-ADN natif', 'FR / Anti-CCP', 'Sérologies hépatites B & C', 'VIH 1 & 2 (Ag/Ac combiné)', 'IgE totales et spécifiques', 'Sous-populations lymphocytaires'],
    delay: '24-48h',
  },
  {
    id: 'bilans',
    icon: ClipboardList,
    title: 'Bilans Packages',
    accent: '#10B981',
    bg: 'bg-emerald-50',
    desc: 'Forfaits sur mesure pour une vision complète de votre santé.',
    tests: ['Bilan santé global (30 tests)', 'Bilan sportif & performance', 'Bilan pré-opératoire', 'Check-up femme 40+', 'Check-up homme 40+', 'Bilan grossesse complet'],
    delay: '24h',
  },
  {
    id: 'neuro',
    icon: Brain,
    title: 'Neurologie & Psychiatrie',
    accent: '#EC4899',
    bg: 'bg-pink-50',
    desc: 'Marqueurs neurobiologiques, dosages thérapeutiques psychotropes.',
    tests: ['Taux lithium', 'Valproate / Carbamazépine', 'Biomarqueurs Alzheimer (LCR)', 'Sérotonine plaquettaire', 'Acide méthylmalonique', 'Homocystéine (neuro)'],
    delay: '48h',
  },
  {
    id: 'pediatrie',
    icon: Baby,
    title: 'Pédiatrie',
    accent: '#06B6D4',
    bg: 'bg-cyan-50',
    desc: 'Analyses adaptées aux enfants, préleveurs expérimentés.',
    tests: ['Dépistage néonatal', 'Bilan nutritionnel enfant', 'Déficit immunitaire primaire', 'Sérologies infantiles', 'Bilan rachitisme', 'Ferritine & carence martiale'],
    delay: '24h',
  },
  {
    id: 'rhumato',
    icon: Bone,
    title: 'Rhumatologie',
    accent: '#64748B',
    bg: 'bg-slate-50',
    desc: 'Marqueurs inflammatoires et articulaires pour suivi rhumatologique.',
    tests: ['VS & CRP', 'Acide urique', 'Anti-CCP / FR', 'HLA B27', 'Calcium & phosphore', 'Ostéocalcine & CTX'],
    delay: '24h',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.07 } }),
}

export default function Services() {
  const [search, setSearch] = useState('')
  const [active, setActive] = useState<string | null>(null)

  const filtered = categories.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.tests.some(t => t.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative container mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <FlaskConical size={14} /> 200+ analyses disponibles
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">Nos Services</h1>
            <p className="text-navy-200 text-xl max-w-2xl mx-auto mb-8">
              Du bilan de routine aux analyses les plus spécialisées — toutes réalisées dans notre laboratoire accrédité ISO 15189.
            </p>
            <div className="max-w-lg mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher une analyse..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cat, i) => (
            <motion.div
              key={cat.id}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-3xl border border-warm-300 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => setActive(active === cat.id ? null : cat.id)}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl ${cat.bg} flex items-center justify-center`}>
                    <cat.icon size={24} style={{ color: cat.accent }} />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-warm-200 text-xs font-medium text-navy-400">
                    <Clock size={12} /> {cat.delay}
                  </div>
                </div>
                <h3 className="text-xl font-display font-bold text-navy mb-2">{cat.title}</h3>
                <p className="text-navy-400 text-sm leading-relaxed mb-5">{cat.desc}</p>
                <div className={`overflow-hidden transition-all duration-300 ${active === cat.id ? 'max-h-96' : 'max-h-0'}`}>
                  <div className="space-y-2 mb-5 pt-4 border-t border-warm-300">
                    {cat.tests.map((t, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-navy-500">
                        <CheckCircle2 size={14} style={{ color: cat.accent }} className="flex-shrink-0" />
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold flex items-center gap-1" style={{ color: cat.accent }}>
                    {active === cat.id ? 'Réduire' : 'Voir les analyses'} <ChevronRight size={14} className={`transition-transform ${active === cat.id ? 'rotate-90' : ''}`} />
                  </span>
                  <Link to="/register" onClick={e => e.stopPropagation()} className="text-xs px-3 py-1.5 rounded-xl font-semibold text-white" style={{ background: cat.accent }}>
                    Commander
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 bg-navy rounded-3xl p-10 lg:p-16 text-center">
          <Beaker size={40} className="text-teal-400 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-white mb-3">Besoin d'une analyse spécifique ?</h2>
          <p className="text-navy-300 mb-6 max-w-xl mx-auto">Notre équipe de biologistes experts est disponible pour vous conseiller sur le bilan le plus adapté à votre situation.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-6 py-3 rounded-2xl font-semibold text-navy" style={{ background: 'linear-gradient(135deg,#00C9A7,#00A186)' }}>Contacter un biologiste</Link>
            <Link to="/pricing" className="px-6 py-3 rounded-2xl font-semibold text-white border border-white/20 hover:bg-white/10 transition-colors">Voir les tarifs</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
