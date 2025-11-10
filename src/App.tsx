import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Cart from './components/Cart'
import Footer from './components/Footer'
import { CartProvider } from './context/CartContext'

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header 
          onCartClick={() => setIsCartOpen(true)} 
          scrolled={scrolled}
        />
        <Hero />
        <Menu />
        <About />
        <Footer />
        <Cart 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />
      </div>
    </CartProvider>
  )
}

export default App
