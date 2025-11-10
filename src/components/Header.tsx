import React from 'react'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

interface HeaderProps {
  onCartClick: () => void
  scrolled: boolean
}

const Header: React.FC<HeaderProps> = ({ onCartClick, scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-background/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
              <span className="text-xl font-bold text-primary">B</span>
            </div>
            <span className="text-xl font-medium text-white">Burger Craft</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#menu" className="text-text-secondary hover:text-white transition-colors duration-300 text-sm uppercase tracking-wider">Carte</a>
            <a href="#about" className="text-text-secondary hover:text-white transition-colors duration-300 text-sm uppercase tracking-wider">À propos</a>
            <a href="#contact" className="text-text-secondary hover:text-white transition-colors duration-300 text-sm uppercase tracking-wider">Contact</a>
          </nav>

          {/* Cart Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onCartClick}
              className="relative p-3 rounded-lg bg-surface/50 hover:bg-surface/70 transition-all duration-300 border border-border/50"
            >
              <ShoppingCart className="w-5 h-5 text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 rounded-lg bg-surface/50 hover:bg-surface/70 transition-all duration-300 border border-border/50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50">
            <a href="#menu" className="block py-3 text-text-secondary hover:text-white transition-colors text-sm uppercase tracking-wider">Carte</a>
            <a href="#about" className="block py-3 text-text-secondary hover:text-white transition-colors text-sm uppercase tracking-wider">À propos</a>
            <a href="#contact" className="block py-3 text-text-secondary hover:text-white transition-colors text-sm uppercase tracking-wider">Contact</a>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
