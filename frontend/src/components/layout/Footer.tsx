import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/logo.png" 
                alt="MedLab Maroc" 
                className="h-10 w-10 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <h3 className="font-display font-bold text-xl">{t('footer.aboutUs')}</h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              MedLab Maroc - Votre laboratoire d'analyses médicales de confiance au Maroc.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="hover:text-teal transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-teal transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-teal transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="text-gray-300 hover:text-teal transition-colors">{t('footer.services')}</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-teal transition-colors">À Propos</Link></li>
              <li><Link to="/pricing" className="text-gray-300 hover:text-teal transition-colors">Tarifs</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-teal transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-teal transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Biochimie</li>
              <li>Hématologie</li>
              <li>Microbiologie</li>
              <li>Hormonologie</li>
              <li>Prélèvement à domicile</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-xl mb-4">{t('footer.contact')}</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-teal flex-shrink-0 mt-0.5" />
                <span>123 Boulevard Mohammed V<br />Casablanca 20000, Maroc</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-teal flex-shrink-0" />
                <span>+212 522 123 456</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-teal flex-shrink-0" />
                <span>contact@medlab.ma</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} MedLab Maroc. {t('footer.allRightsReserved')}</p>
        </div>
      </div>
    </footer>
  )
}
