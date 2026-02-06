
import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface CartItem {
  id: string;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  addToCart: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isNotifying: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isNotifying, setIsNotifying] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (id: string, qty: number) => {
    setItems(prev => {
      const existing = prev.find(item => item.id === id);
      if (existing) {
        return prev.map(item => item.id === id ? { ...item, quantity: item.quantity + qty } : item);
      }
      return [...prev, { id, quantity: qty }];
    });

    setIsNotifying(true);
    setIsCartOpen(true); // Auto open cart on add
    setTimeout(() => setIsNotifying(false), 2000);
  };

  const removeFromCart = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty < 1) return;
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems: items, 
      cartCount, 
      addToCart, 
      removeFromCart,
      updateQuantity,
      isCartOpen, 
      setIsCartOpen, 
      isNotifying 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
