import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, Tag, Sparkles, ArrowRight } from 'lucide-react'

const packages = [
  {
    name: 'Bilan Essentiel',
    price: '299',
    desc: 'Les analyses fondamentales pour un suivi santé de base.',
    tests: ['NFS / Hémogramme', 'Glycémie à jeun', 'Créatinine & Urée', 'Bilan hépatique (3 marqueurs)', 'Ionogramme de base'],
    highlight: false,
    badge: null,
    color: '#64748B',
  },
  {
    name: 'Bilan Complet',
    price: '599',
    desc: 'Le bilan santé référence, recommandé une fois par an.',
    tests: ['Tout le Bilan Essentiel', 'HbA1c', 'Bilan lipidique complet', 'TSH / T4 libre', 'CRP ultrasensible', 'Ferritine & Vitamines D & B12', 'ECBU (cytobactériologique)'],
    highlight: true,
    badge: 'Recommandé',
    color: '#00C9A7',
  },
  {
    name: 'Bilan Premium',
    price: '1 199',
    desc: 'Bilan exhaustif avec interprétation médicale personnalisée.',
    tests: ['Tout le Bilan Complet', 'Hormones thyroïdiennes & surrénaliennes', 'PSA (hommes)', 'AMH (femmes)', 'Marqueurs cardiaques', 'Panel auto-immunité', 'Consultation biologiste incluse'],
    highlight: false,
    badge: 'Premium',
    color: '#8B5CF6',
  },
]

const popularTests = [
  { name: 'NFS (Hémogramme)', price: '85 MAD', delay: '24h' },
  { name: 'Glycémie à jeun', price: '45 MAD', delay: '4h' },
  { name: 'TSH', price: '120 MAD', delay: '24h' },
  { name: 'Bilan lipidique', price: '150 MAD', delay: '24h' },
  { name: 'PSA total', price: '130 MAD', delay: '24h' },
  { name: 'HbA1c', price: '110 MAD', delay: '24h' },
  { name: 'Créatinine', price: '60 MAD', delay: '4h' },
  { name: 'CRP ultrasensible', price: '95 MAD', delay: '4h' },
  { name: 'Ferritine', price: '100 MAD', delay: '24h' },
  { name: 'Vitamine D', price: '180 MAD', delay: '48h' },
  { name: 'Beta-HCG (grossesse)', price: '90 MAD', delay: '2h' },
  { name: 'PCR COVID/Grippe', price: '350 MAD', delay: '6h' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
}

export default function Pricing() {
  const [tab, setTab] = useState<'packages' | 'tests'>('packages')

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative container mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <Tag size={14} /> Tarifs transparents · Pas de frais cachés
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">Tarifs & Forfaits</h1>
            <p className="text-navy-200 text-xl max-w-xl mx-auto mb-8">Des tarifs clairs et abordables pour prendre soin de votre santé sans mauvaise surprise.</p>
            <div className="inline-flex bg-white/10 rounded-2xl p-1 border border-white/20">
              <button onClick={() => setTab('packages')} className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'packages' ? 'bg-white text-navy shadow-sm' : 'text-white hover:bg-white/10'}`}>
                Forfaits
              </button>
              <button onClick={() => setTab('tests')} className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === 'tests' ? 'bg-white text-navy shadow-sm' : 'text-white hover:bg-white/10'}`}>
                Analyses à l'unité
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16">
        {tab === 'packages' ? (
          <>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {packages.map((pkg, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  className={`relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${pkg.highlight ? 'border-teal-500 shadow-xl shadow-teal-500/10' : 'border-warm-300'}`}>
                  {pkg.badge && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-lg" style={{ background: pkg.color }}>
                        <Sparkles size={12} /> {pkg.badge}
                      </span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="text-xl font-display font-bold text-navy mb-2">{pkg.name}</h3>
                    <p className="text-navy-400 text-sm">{pkg.desc}</p>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-display font-bold text-navy">{pkg.price}</span>
                    <span className="text-navy-400 text-sm ml-2">MAD</span>
                  </div>
                  <div className="space-y-3 mb-8">
                    {pkg.tests.map((t, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-navy-600">
                        <CheckCircle2 size={15} className="flex-shrink-0" style={{ color: pkg.color }} />
                        {t}
                      </div>
                    ))}
                  </div>
                  <Link to="/register" className="block w-full py-3.5 rounded-2xl font-semibold text-center transition-all hover:scale-[1.02] hover:shadow-lg text-sm"
                    style={pkg.highlight ? { background: 'linear-gradient(135deg,#00C9A7,#00A186)', color: '#0A1628' } : { background: '#F8F7F4', color: '#0A1628', border: `2px solid ${pkg.color}20` }}>
                    Choisir ce forfait <ArrowRight size={14} className="inline ml-1" />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Info note */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 text-center">
              <p className="text-blue-700 text-sm">Les tarifs sont donnés à titre indicatif. Un devis personnalisé peut être établi pour les entreprises et les médecins partenaires. <Link to="/contact" className="font-semibold underline">Contactez-nous</Link>.</p>
            </div>
          </>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl border border-warm-300 overflow-hidden shadow-sm">
              <div className="grid grid-cols-3 bg-navy px-6 py-4 text-white text-sm font-semibold">
                <span>Analyse</span><span className="text-center">Délai</span><span className="text-right">Tarif</span>
              </div>
              {popularTests.map((t, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" animate="visible"
                  className="grid grid-cols-3 px-6 py-4 border-b border-warm-200 last:border-0 hover:bg-warm-100 transition-colors items-center">
                  <span className="font-medium text-navy text-sm">{t.name}</span>
                  <span className="text-center text-navy-400 text-xs">{t.delay}</span>
                  <span className="text-right font-semibold text-teal-600">{t.price}</span>
                </motion.div>
              ))}
            </div>
            <p className="text-center text-navy-400 text-sm mt-6">Liste non exhaustive. <Link to="/contact" className="text-teal-600 font-semibold hover:underline">Demandez un devis complet.</Link></p>
          </div>
        )}
      </div>
    </div>
  )
}
