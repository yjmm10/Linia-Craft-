
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { PRODUCTS, Icons } from '../constants';

const CartDrawer: React.FC = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity } = useCart();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();

  // Calculate total price
  const total = cartItems.reduce((sum, item) => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 animate-in fade-in"
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-l border-black/5">
        <div className="flex items-center justify-between p-8 border-b border-black/5">
          <h2 className="text-xl font-light tracking-tighter">{t('cart.title')} ({cartItems.length})</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:rotate-90 transition-transform duration-500"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-8 space-y-8">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-4">
              <Icons.Cart />
              <p className="text-xs tracking-[0.2em] uppercase">{t('cart.empty')}</p>
              <button 
                onClick={() => { setIsCartOpen(false); navigate('/shop'); }}
                className="mt-8 border-b border-gray-300 pb-1 text-xs text-black hover:border-black transition-colors"
              >
                {t('shop.discover')}
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const product = PRODUCTS.find(p => p.id === item.id);
              if (!product) return null;

              return (
                <div key={item.id} className="flex gap-6 animate-in slide-in-from-bottom-2 duration-500">
                  <div className="w-20 h-24 bg-gray-50 flex-shrink-0 overflow-hidden line-art-border">
                    <img src={product.image} alt={product.name[lang]} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-light leading-snug w-2/3">{product.name[lang]}</h3>
                      <span className="text-sm font-medium">¥{product.price * item.quantity}</span>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-black/10">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 hover:bg-black hover:text-white transition-colors text-xs"
                          disabled={item.quantity <= 1}
                        >-</button>
                        <span className="px-2 text-xs w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 hover:bg-black hover:text-white transition-colors text-xs"
                        >+</button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] text-gray-400 hover:text-red-500 underline decoration-transparent hover:decoration-red-500 underline-offset-4 transition-all uppercase tracking-wider"
                      >
                        {t('cart.remove')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-8 bg-gray-50 border-t border-black/5">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs tracking-[0.2em] uppercase text-gray-400">{t('cart.subtotal')}</span>
              <span className="text-xl font-light">¥{total}.00</span>
            </div>
            <button 
              onClick={() => {
                setIsCartOpen(false);
                alert(lang === 'zh' ? '功能开发中...' : 'Feature under development...');
              }}
              className="w-full bg-black text-white py-4 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-800 transition-colors font-bold"
            >
              {t('cart.checkout')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
