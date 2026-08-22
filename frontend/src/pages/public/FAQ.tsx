import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDown, Search, HelpCircle, MessageSquare } from 'lucide-react'

const faqData = [
  {
    category: 'Rendez-vous & Prélèvement',
    items: [
      { q: "Comment prendre rendez-vous ?", a: "Vous pouvez prendre rendez-vous en ligne via votre espace patient, par téléphone au +212 5 22-XX-XX-XX ou directement à l'accueil de l'un de nos 3 centres." },
      { q: "Proposez-vous le prélèvement à domicile ?", a: "Oui, nous offrons un service de prélèvement à domicile dans un rayon de 20 km autour de chacun de nos centres. Une majoration de 80 MAD est appliquée. Disponible du lundi au samedi de 7h à 11h." },
      { q: "Faut-il être à jeun pour une prise de sang ?", a: "Cela dépend de l'analyse prescrite. Un jeûne de 10-12h est nécessaire pour la glycémie, le bilan lipidique, et certaines hormones. Votre ordonnance précise généralement cette information. En cas de doute, appelez-nous." },
      { q: "Quels documents apporter lors du rendez-vous ?", a: "Munissez-vous de votre CIN/passeport, votre carnet de santé ou ordonnance médicale, et votre carte d'assurance maladie (CNSS/CNOPS/Mutuelle) si vous souhaitez une prise en charge." },
    ],
  },
  {
    category: 'Résultats & Délais',
    items: [
      { q: "Quel est le délai pour recevoir mes résultats ?", a: "La plupart des analyses courantes sont disponibles en 24h. Les analyses spécialisées (génétique, PCR, auto-immunité) peuvent nécessiter 48 à 72h. Les urgences biologiques sont traitées en 2 à 4h." },
      { q: "Comment accéder à mes résultats en ligne ?", a: "Une fois votre compte créé, vous recevez une notification WhatsApp et email dès que vos résultats sont disponibles. Connectez-vous à votre espace patient pour les consulter, les télécharger en PDF ou les partager avec votre médecin." },
      { q: "Puis-je partager mes résultats avec mon médecin ?", a: "Oui, directement depuis votre espace patient. Vous pouvez générer un lien sécurisé à durée limitée ou envoyer les résultats par email à votre médecin en un clic." },
      { q: "Les résultats sont-ils accompagnés d'une interprétation ?", a: "Chaque résultat est accompagné des valeurs de référence et d'un commentaire du biologiste. Pour les bilans Premium, une consultation téléphonique avec un biologiste est incluse." },
    ],
  },
  {
    category: 'Tarifs & Remboursements',
    items: [
      { q: "Vos analyses sont-elles remboursables par la CNSS/CNOPS ?", a: "Oui, les analyses prescrites par un médecin peuvent faire l'objet d'une prise en charge partielle par la CNSS, la CNOPS ou votre mutuelle. Présentez votre carte d'affilié lors du prélèvement." },
      { q: "Quels modes de paiement acceptez-vous ?", a: "Nous acceptons les espèces, les chèques, les cartes bancaires (Visa/Mastercard) et les virements bancaires. La facturation électronique est disponible depuis votre espace patient." },
      { q: "Y a-t-il une réduction pour les analyses multiples ?", a: "Nos forfaits Bilan Complet et Bilan Premium offrent des réductions allant jusqu'à 30% par rapport au tarif individuel de chaque analyse." },
    ],
  },
  {
    category: 'Espace Patient & Sécurité',
    items: [
      { q: "Comment créer mon espace patient ?", a: "Rendez-vous sur notre site et cliquez sur « Créer un compte ». Il vous suffira de renseigner vos informations, de valider votre email et numéro de téléphone via un code OTP." },
      { q: "Mes données médicales sont-elles sécurisées ?", a: "Absolument. Toutes vos données sont chiffrées de bout en bout (AES-256), hébergées sur des serveurs sécurisés au Maroc, et traitées conformément à la loi 09-08 sur la protection des données personnelles." },
      { q: "J'ai oublié mon mot de passe, que faire ?", a: "Cliquez sur « Mot de passe oublié » sur la page de connexion. Vous recevrez un lien de réinitialisation par email et SMS valable 15 minutes." },
    ],
  },
]

export default function FAQ() {
  const [search, setSearch] = useState('')
  const [openItem, setOpenItem] = useState<string | null>(null)

  const filtered = faqData.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase())
    ),
  })).filter(cat => cat.items.length > 0)

  return (
    <div className="min-h-screen bg-warm">
      {/* Hero */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(0,201,167,0.2) 1px,transparent 1px),linear-gradient(90deg,rgba(0,201,167,0.2) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="relative container mx-auto px-6 lg:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-sm font-medium mb-6">
              <HelpCircle size={14} /> Questions fréquentes
            </span>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-white mb-4">FAQ</h1>
            <p className="text-navy-200 text-xl max-w-xl mx-auto mb-8">Retrouvez les réponses aux questions les plus fréquentes.</p>
            <div className="max-w-lg mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une question..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-navy-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 backdrop-blur-sm" />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-16 max-w-4xl">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <HelpCircle size={40} className="text-navy-300 mx-auto mb-4" />
            <p className="text-navy-400">Aucune question ne correspond à votre recherche.</p>
            <Link to="/contact" className="mt-4 inline-flex items-center gap-2 text-teal-600 font-semibold hover:underline">
              <MessageSquare size={16} /> Posez votre question directement
            </Link>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((cat, ci) => (
              <motion.div key={ci} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.1 }}>
                <h2 className="text-xl font-display font-bold text-navy mb-4 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-600 text-sm font-bold">{ci + 1}</span>
                  {cat.category}
                </h2>
                <div className="space-y-3">
                  {cat.items.map((item, ii) => {
                    const key = `${ci}-${ii}`
                    const open = openItem === key
                    return (
                      <div key={ii} className="bg-white rounded-2xl border border-warm-300 overflow-hidden hover:border-teal-200 transition-colors">
                        <button onClick={() => setOpenItem(open ? null : key)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                          <span className="font-medium text-navy pr-4 text-sm">{item.q}</span>
                          <ChevronDown size={18} className={`text-teal-500 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {open && (
                            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                              <p className="px-6 pb-5 text-navy-400 text-sm leading-relaxed">{item.a}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-16 bg-navy rounded-3xl p-10 text-center">
          <MessageSquare size={36} className="text-teal-400 mx-auto mb-4" />
          <h3 className="text-2xl font-display font-bold text-white mb-2">Vous n'avez pas trouvé votre réponse ?</h3>
          <p className="text-navy-300 mb-6">Notre équipe est disponible pour répondre à toutes vos questions.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-navy" style={{ background: 'linear-gradient(135deg,#00C9A7,#00A186)' }}>
            Contactez-nous <MessageSquare size={16} />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
