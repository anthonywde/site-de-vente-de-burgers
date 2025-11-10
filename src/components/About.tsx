import React from 'react'
import { ChefHat, Truck, Clock, Award } from 'lucide-react'

const About: React.FC = () => {
  const features = [
    {
      icon: ChefHat,
      title: "Savoir-faire Artisanal",
      description: "Une équipe de chefs expérimentés dédiée à l'excellence culinaire"
    },
    {
      icon: Truck,
      title: "Approvisionnement Local",
      description: "Partenariats exclusifs avec des producteurs français sélectionnés"
    },
    {
      icon: Clock,
      title: "Fraîcheur Garantie",
      description: "Préparation à la commande pour une qualité optimale"
    },
    {
      icon: Award,
      title: "Standards d'Excellence",
      description: "Certification qualité et traçabilité de tous nos produits"
    }
  ]

  return (
    <section id="about" className="py-24 px-4 bg-surface/20">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              Notre Philosophie
            </h2>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed font-light">
              Depuis notre création en 2020, nous avons fait le choix de l'excellence. 
              Notre établissement incarne une vision moderne de la restauration rapide 
              haut de gamme, où chaque détail compte.
            </p>
            <p className="text-base text-text-secondary mb-12 leading-relaxed font-light">
              Nous sélectionnons rigoureusement nos fournisseurs, privilégiant les circuits 
              courts et les produits d'exception. Cette exigence se retrouve dans chaque 
              création, de la conception à la dégustation.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1 text-white text-sm">{feature.title}</h3>
                    <p className="text-xs text-text-secondary font-light leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.pexels.com/photos/3616956/pexels-photo-3616956.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Chef en cuisine"
                  className="rounded-xl w-full h-48 object-cover"
                />
                <img 
                  src="https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Burger signature"
                  className="rounded-xl w-full h-64 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img 
                  src="https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Ingrédients premium"
                  className="rounded-xl w-full h-64 object-cover"
                />
                <img 
                  src="https://images.pexels.com/photos/4253312/pexels-photo-4253312.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Ambiance restaurant"
                  className="rounded-xl w-full h-48 object-cover"
                />
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
