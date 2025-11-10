import React from 'react'
import { ChevronDown, Award } from 'lucide-react'

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
          alt="Burger artisanal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background"></div>
      </div>

      {/* Subtle floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-float animation-delay-400"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="flex items-center justify-center mb-8">
          <Award className="w-6 h-6 text-primary mr-2" />
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Établissement Premium</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Excellence</span>
          <br />
          <span className="text-gradient-subtle">Gastronomique</span>
        </h1>

        <p className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Une approche raffinée du burger artisanal, où tradition et innovation 
          se rencontrent pour créer une expérience culinaire d'exception.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#menu" className="btn-primary-refined inline-flex items-center space-x-2 group">
            <span>Consulter la Carte</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </a>
          <button className="px-8 py-4 rounded-lg border border-primary/30 text-white font-medium 
                           hover:bg-primary/10 transition-all duration-300">
            Réserver une Table
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-light text-white mb-2">100%</div>
            <div className="text-text-secondary text-sm uppercase tracking-wider">Origine France</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-light text-white mb-2">2020</div>
            <div className="text-text-secondary text-sm uppercase tracking-wider">Depuis</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-light text-white mb-2">★★★</div>
            <div className="text-text-secondary text-sm uppercase tracking-wider">Distinction</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
        <ChevronDown className="w-6 h-6 text-primary/60 animate-bounce" />
      </div>
    </section>
  )
}

export default Hero
