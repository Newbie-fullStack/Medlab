import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, Clock, ArrowRight, BookOpen } from 'lucide-react'

const posts = [
  { slug: 'comprendre-nfs', title: 'Comment lire et comprendre votre NFS (hémogramme) ?', category: 'Éducation', date: '15 Mai 2024', readTime: '5 min', excerpt: "La NFS est l'analyse la plus prescrite en biologie médicale. Découvrez comment interpréter chaque valeur : globules rouges, blancs, plaquettes et bien plus.", color: '#00C9A7', featured: true },
  { slug: 'diabete-bilan', title: 'Diabète : quels bilans biologiques surveiller régulièrement ?', category: 'Maladies chroniques', date: '10 Mai 2024', readTime: '7 min', excerpt: "HbA1c, glycémie post-prandiale, microalbuminurie... Le point complet sur le suivi biologique du diabète de type 1 et 2.", color: '#F59E0B', featured: false },
  { slug: 'thyroide-tsh', title: "TSH, T3, T4 : le guide complet du bilan thyroïdien", category: 'Hormonologie', date: '5 Mai 2024', readTime: '6 min', excerpt: "Hyperthyroïdie, hypothyroïdie, nodules... Comment le bilan biologique aide au diagnostic et au suivi des pathologies thyroïdiennes.", color: '#8B5CF6', featured: false },
  { slug: 'vitamine-d', title: 'Carence en vitamine D : épidémie silencieuse au Maroc', category: 'Nutrition', date: '28 Avr 2024', readTime: '4 min', excerpt: "Fatigue, douleurs osseuses, immunité affaiblie... La carence en vitamine D touche plus de 70% des Marocains. Dépistage et prise en charge.", color: '#F43F5E', featured: false },
  { slug: 'pcr-vs-serologie', title: 'PCR vs Sérologie : quelle différence pour le diagnostic infectieux ?', category: 'Biologie moléculaire', date: '20 Avr 2024', readTime: '5 min', excerpt: "PCR, antigène, anticorps IgM/IgG... Comprendre les différentes stratégies diagnostiques pour les infections virales et bactériennes.", color: '#3B82F6', featured: false },
  { slug: 'bilan-cardiovasculaire', title: 'Bilan cardiovasculaire : quels marqueurs en 2024 ?', category: 'Cardiologie', date: '15 Avr 2024', readTime: '8 min', excerpt: "Au-delà du cholestérol, les nouveaux marqueurs comme la CRP hs, la Lp(a) et les apolipoprotéines révolutionnent la stratification du risque cardio.", color: '#EC4899', featured: false },
]

const categories = ['Tous', 'Éducation', 'Maladies chroniques', 'Hormonologie', 'Nutrition', 'Biologie moléculaire', 'Cardiologie']

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.08 } }),
}

export default function Blog() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('Tous')

  const filtered = posts.filter(p =>
    (cat === 'Tous' || p.category === cat) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase()))
  )

  const featured = filtered.find(p => p.featured)
  const rest = filtered.filter(p => !p.featured)

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative container mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <BookOpen size={14} /> Santé & Science
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">Blog MedLab</h1>
            <p className="text-navy-200 text-xl max-w-xl mx-auto mb-8">Articles, conseils et actualités de biologie médicale rédigés par nos biologistes.</p>
            <div className="max-w-lg mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un article..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 backdrop-blur-sm" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-12">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${cat === c ? 'bg-navy text-white' : 'bg-white text-navy-400 border border-warm-300 hover:border-teal-300 hover:text-teal-600'}`}>
              {c}
            </button>
          ))}
        </div>

        {/* Featured */}
        {featured && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
            <Link to={`/blog/${featured.slug}`} className="group block bg-white rounded-3xl border border-warm-300 overflow-hidden hover:shadow-2xl transition-all duration-300">
              <div className="grid lg:grid-cols-2">
                <div className="h-64 lg:h-auto" style={{ background: `linear-gradient(135deg, ${featured.color}20, ${featured.color}08)` }}>
                  <div className="h-full flex items-center justify-center">
                    <BookOpen size={80} style={{ color: featured.color }} className="opacity-30" />
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: featured.color }}>{featured.category}</span>
                    <span className="text-xs text-navy-400 flex items-center gap-1"><Clock size={12} /> {featured.readTime}</span>
                    <span className="text-xs text-navy-400">{featured.date}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-display font-bold text-navy mb-4 group-hover:text-teal-600 transition-colors">{featured.title}</h2>
                  <p className="text-navy-400 leading-relaxed mb-6 text-sm">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-2 font-semibold text-teal-600 text-sm">
                    Lire l'article <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.div key={post.slug} custom={i} variants={fadeUp} initial="hidden" animate="visible">
              <Link to={`/blog/${post.slug}`} className="group block bg-white rounded-3xl border border-warm-300 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="h-44 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${post.color}15, ${post.color}05)` }}>
                  <BookOpen size={48} style={{ color: post.color }} className="opacity-40" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold text-white" style={{ background: post.color }}>{post.category}</span>
                    <span className="text-xs text-navy-400 flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-navy mb-3 text-base group-hover:text-teal-600 transition-colors leading-snug">{post.title}</h3>
                  <p className="text-navy-400 text-xs leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-navy-400">{post.date}</span>
                    <span className="text-xs font-semibold text-teal-600 flex items-center gap-1">Lire <ArrowRight size={12} /></span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen size={40} className="text-navy-300 mx-auto mb-4" />
            <p className="text-navy-400">Aucun article trouvé.</p>
          </div>
        )}
      </div>
    </div>
  )
}
