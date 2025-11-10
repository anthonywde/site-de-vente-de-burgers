import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-surface/30 py-20 px-4 border-t border-border/50">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                <span className="text-xl font-bold text-primary">B</span>
              </div>
              <span className="text-xl font-medium text-white">Burger Craft</span>
            </div>
            <p className="text-text-secondary text-sm font-light leading-relaxed">
              Une approche raffinée du burger artisanal, 
              où excellence et créativité se rencontrent.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Coordonnées</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-text-secondary">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span className="text-sm font-light">123 Avenue des Champs<br />75008 Paris</span>
              </div>
              <div className="flex items-center space-x-3 text-text-secondary">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm font-light">01 42 56 78 90</span>
              </div>
              <div className="flex items-center space-x-3 text-text-secondary">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm font-light">contact@burgercraft.fr</span>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Horaires d'ouverture</h3>
            <div className="space-y-2 text-text-secondary text-sm font-light">
              <div className="flex items-center space-x-2 mb-3">
                <Clock className="w-4 h-4 text-primary" />
                <span className="font-medium">Service continu</span>
              </div>
              <p>Lundi - Jeudi : 12h00 - 22h30</p>
              <p>Vendredi - Samedi : 12h00 - 23h30</p>
              <p>Dimanche : 12h00 - 22h00</p>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-medium mb-6 uppercase tracking-wider text-sm">Newsletter</h3>
            <p className="text-text-secondary text-sm font-light mb-4">
              Recevez nos actualités et offres exclusives
            </p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Votre email"
                className="w-full px-4 py-3 bg-background/50 border border-border/50 rounded-lg text-sm 
                         focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="w-full px-4 py-3 bg-primary/20 text-primary border border-primary/30 
                               rounded-lg text-sm font-medium hover:bg-primary/30 transition-all duration-300">
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center text-text-secondary text-sm font-light">
          <p>&copy; 2025 Burger Craft. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
