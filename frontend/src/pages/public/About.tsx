import { motion } from 'framer-motion'
import { Award, Users, FlaskConical, ShieldCheck, MapPin, CheckCircle2, Star, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const values = [
  { icon: ShieldCheck, title: 'Fiabilité', desc: 'Contrôle qualité interne quotidien et participation aux programmes de contrôle externe (EQAS).', color: 'text-teal-600', bg: 'bg-teal-50' },
  { icon: Users, title: 'Proximité', desc: "Notre équipe accueille chaque patient avec bienveillance et s'adapte à ses besoins spécifiques.", color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: TrendingUp, title: 'Innovation', desc: "Investissement continu dans les nouvelles technologies pour offrir les analyses les plus avancées.", color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: FlaskConical, title: 'Expertise', desc: "Biologistes diplômés spécialisés dans chaque domaine, avec une veille scientifique permanente.", color: 'text-amber-600', bg: 'bg-amber-50' },
]

const team = [
  { name: 'Dr. Nadia Chraibi', role: 'Biologiste responsable', spec: 'Biologie moléculaire', initials: 'NC', color: '#00C9A7' },
  { name: 'Dr. Youssef Ait Omar', role: 'Biologiste médical', spec: 'Immunologie', initials: 'YA', color: '#3B82F6' },
  { name: 'Dr. Sanaa Berrada', role: 'Biologiste médicale', spec: 'Hormonologie', initials: 'SB', color: '#8B5CF6' },
  { name: 'Dr. Hassan Tazi', role: 'Biologiste médical', spec: 'Microbiologie', initials: 'HT', color: '#F43F5E' },
]

const milestones = [
  { year: '2009', event: 'Création du laboratoire à Casablanca' },
  { year: '2012', event: "Ouverture d'une 2ème antenne à Rabat" },
  { year: '2015', event: 'Première accréditation ISO 15189' },
  { year: '2018', event: 'Lancement du service de prélèvement à domicile' },
  { year: '2021', event: 'Déploiement de la plateforme digitale patient' },
  { year: '2024', event: 'Intégration de la biologie moléculaire & IA' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
}

export default function About() {
  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle,#00C9A7,transparent 70%)' }} />
        <div className="relative container mx-auto px-6 lg:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <Award size={14} /> Fondé en 2009 · Accrédité ISO 15189
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              15 ans d'excellence<br />au service de votre santé
            </h1>
            <p className="text-navy-200 text-xl leading-relaxed max-w-2xl">
              MedLab Maroc est un laboratoire de référence au Maroc, combinant rigueur scientifique, technologie de pointe et une approche centrée sur le patient.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-white border-b border-warm-300">
        <div className="container mx-auto px-6 lg:px-12 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { val: '50 000+', label: 'Patients suivis', icon: Users },
            { val: '200+', label: 'Analyses', icon: FlaskConical },
            { val: '3', label: 'Centres', icon: MapPin },
            { val: '15 ans', label: "D'expérience", icon: Award },
          ].map((s, i) => (
            <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mx-auto mb-3">
                <s.icon size={22} className="text-teal-600" />
              </div>
              <p className="text-3xl font-display font-bold text-navy">{s.val}</p>
              <p className="text-navy-400 text-sm mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-20 space-y-24">

        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">Notre mission</span>
            <h2 className="text-4xl font-display font-bold text-navy mb-6">Rendre la biologie médicale accessible et compréhensible</h2>
            <p className="text-navy-400 leading-relaxed mb-6">
              Depuis 2009, MedLab Maroc s'engage à fournir des résultats d'analyses médicales fiables, rapides et interprétés de façon claire pour chaque patient.
            </p>
            <p className="text-navy-400 leading-relaxed mb-8">
              Notre plateforme digitale permet à chaque patient de consulter ses résultats en ligne, de prendre rendez-vous et de suivre l'évolution de ses marqueurs biologiques dans le temps.
            </p>
            <div className="space-y-3">
              {['Résultats certifiés ISO 15189', 'Biologistes qualifiés disponibles 7j/7', "Confidentialité et sécurité des données garanties", 'Interprétation médicale incluse'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-teal-500 flex-shrink-0" />
                  <span className="text-navy-600 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="grid grid-cols-2 gap-4">
            {values.map((v, i) => (
              <div key={i} className={`${v.bg} rounded-2xl p-6 border border-warm-300`}>
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm">
                  <v.icon size={20} className={v.color} />
                </div>
                <h4 className="font-display font-bold text-navy mb-2">{v.title}</h4>
                <p className="text-navy-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Timeline */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">Notre histoire</span>
            <h2 className="text-4xl font-display font-bold text-navy">15 ans d'évolution</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-warm-400 hidden md:block" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className={`flex gap-6 md:gap-0 items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-2xl p-6 border border-warm-300 shadow-sm hover:shadow-md transition-shadow inline-block w-full md:w-auto">
                      <span className="text-teal-600 font-display font-bold text-2xl">{m.year}</span>
                      <p className="text-navy mt-1 font-medium">{m.event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-5 h-5 rounded-full border-4 border-teal-500 bg-white z-10 flex-shrink-0 absolute left-1/2 -translate-x-1/2" />
                  <div className="md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-teal-500/10 text-teal-700 text-sm font-semibold mb-4">Notre équipe</span>
            <h2 className="text-4xl font-display font-bold text-navy">Des biologistes experts</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="bg-white rounded-3xl p-8 text-center border border-warm-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 text-white text-xl font-bold font-display" style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}99)` }}>
                  {member.initials}
                </div>
                <div className="flex justify-center mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} className="text-amber-400" fill="currentColor" />)}
                </div>
                <h4 className="font-display font-bold text-navy mb-1">{member.name}</h4>
                <p className="text-teal-600 text-sm font-medium mb-1">{member.role}</p>
                <p className="text-navy-400 text-xs">{member.spec}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-navy rounded-3xl p-12 text-center">
          <Award size={40} className="text-teal-400 mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-white mb-3">Accréditations & Certifications</h2>
          <p className="text-navy-300 mb-8 max-w-xl mx-auto">Nos laboratoires respectent les normes les plus strictes de qualité et de sécurité.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['ISO 15189:2022', 'COFRAC', 'Ministère de la Santé Maroc', 'EQAS Participant', 'RGPD Conforme'].map((cert, i) => (
              <span key={i} className="px-5 py-2.5 rounded-xl border border-teal-500/30 bg-teal-500/10 text-teal-300 font-medium text-sm">
                {cert}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="px-6 py-3 rounded-2xl font-semibold text-navy" style={{ background: 'linear-gradient(135deg,#00C9A7,#00A186)' }}>Nous contacter</Link>
            <Link to="/services" className="px-6 py-3 rounded-2xl font-semibold text-white border border-white/20 hover:bg-white/10 transition-colors">Nos analyses</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
