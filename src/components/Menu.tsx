import React, { useState } from 'react'
import { Plus, Flame, Leaf, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { burgers } from '../data/burgers'

const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { addItem } = useCart()

  const categories = [
    { id: 'all', name: 'Toute la carte', icon: null },
    { id: 'classic', name: 'Les Essentiels', icon: Star },
    { id: 'signature', name: 'Créations Signature', icon: Flame },
    { id: 'veggie', name: 'Options Végétales', icon: Leaf },
  ]

  const filteredBurgers = selectedCategory === 'all' 
    ? burgers 
    : burgers.filter(burger => burger.category === selectedCategory)

  return (
    <section id="menu" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Notre Carte
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-light">
            Une sélection minutieuse de créations artisanales, élaborées avec les meilleurs ingrédients
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 text-sm uppercase tracking-wider
                ${selectedCategory === category.id 
                  ? 'bg-primary/20 text-primary border border-primary/30' 
                  : 'bg-surface/50 text-text-secondary hover:bg-surface/70 border border-transparent'}`}
            >
              {category.icon && <category.icon className="w-4 h-4" />}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Burger Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBurgers.map((burger, index) => (
            <div
              key={burger.id}
              className="bg-surface/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={burger.image} 
                  alt={burger.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {burger.isNew && (
                  <span className="absolute top-4 left-4 bg-background/90 text-primary px-3 py-1 rounded-lg text-xs font-medium uppercase tracking-wider">
                    Nouveauté
                  </span>
                )}
                {burger.isPopular && (
                  <span className="absolute top-4 right-4 bg-background/90 text-white px-3 py-1 rounded-lg text-xs font-medium uppercase tracking-wider flex items-center space-x-1">
                    <Flame className="w-3 h-3" />
                    <span>Recommandé</span>
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-white">{burger.name}</h3>
                <p className="text-text-secondary text-sm mb-4 line-clamp-2 font-light">{burger.description}</p>
                
                {/* Ingredients */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {burger.ingredients.slice(0, 3).map((ingredient, i) => (
                    <span key={i} className="text-xs text-text-secondary/70 font-light">
                      {ingredient}{i < 2 && i < burger.ingredients.length - 1 ? ' •' : ''}
                    </span>
                  ))}
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-light text-white">{burger.price.toFixed(2)}€</span>
                  <button
                    onClick={() => addItem(burger)}
                    className="bg-primary/20 text-primary p-3 rounded-lg hover:bg-primary/30 
                             transition-all duration-300 group border border-primary/30"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
