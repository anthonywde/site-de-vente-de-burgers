import React from 'react'
import { X, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  const { items, removeItem, updateQuantity, total } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-surface/95 backdrop-blur-lg z-50 shadow-2xl 
                      transform transition-transform duration-300 border-l border-border/50">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border/50">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-medium text-white">Votre Commande</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-background/50 transition-colors"
            >
              <X className="w-5 h-5 text-text-secondary" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="w-12 h-12 text-text-secondary/50 mx-auto mb-4" />
                <p className="text-text-secondary font-light">Votre panier est vide</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="bg-background/50 rounded-xl p-4 border border-border/50">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-white mb-1">{item.name}</h3>
                        <p className="text-text-secondary text-sm font-light">{item.price.toFixed(2)}€</p>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2 mt-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg bg-surface/50 flex items-center justify-center 
                                     hover:bg-surface/70 transition-colors border border-border/50"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-light">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-surface/50 flex items-center justify-center 
                                     hover:bg-surface/70 transition-colors border border-border/50"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 rounded-lg hover:bg-surface/50 transition-colors"
                      >
                        <X className="w-4 h-4 text-text-secondary/70" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border/50 p-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>Sous-total</span>
                  <span>{total.toFixed(2)}€</span>
                </div>
                <div className="flex items-center justify-between text-sm text-text-secondary">
                  <span>Livraison</span>
                  <span>Gratuite</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-lg font-medium text-white pt-2 border-t border-border/50">
                <span>Total</span>
                <span>{total.toFixed(2)}€</span>
              </div>
              <button className="w-full btn-primary-refined">
                Finaliser la commande
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Cart
