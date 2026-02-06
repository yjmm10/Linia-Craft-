
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { PRODUCTS, Icons } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isBuying, setIsBuying] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) return null;

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product.id, quantity);
      setIsAdding(false);
    }, 600);
  };

  const handleBuyNow = () => {
    setIsBuying(true);
    setTimeout(() => {
      setIsBuying(false);
      alert(lang === 'zh' ? '正在前往结算中心...' : 'Redirecting to checkout...');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-700 ease-out">
      {/* Checkout Overlay Loading */}
      {isBuying && (
        <div className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-md flex items-center justify-center animate-in fade-in duration-300">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border border-black/10 border-t-black animate-spin rounded-full mb-6"></div>
            <p className="text-[10px] tracking-[0.5em] uppercase font-bold text-black animate-pulse">
              {t('product.processing')}
            </p>
          </div>
        </div>
      )}

      <div className="mb-24 flex items-center justify-between border-b border-black/5 pb-12">
        <nav className="flex text-[10px] tracking-[0.3em] text-gray-300 uppercase font-bold">
          <Link to="/" className="hover:text-black transition-colors">{t('nav.index')}</Link>
          <span className="mx-4 text-gray-100">/</span>
          <Link to="/shop" className="hover:text-black transition-colors">{t('nav.shop')}</Link>
          <span className="mx-4 text-gray-100">/</span>
          <span className="text-black">{product.name[lang]}</span>
        </nav>
        <button onClick={() => navigate(-1)} className="text-[10px] tracking-[0.3em] font-bold text-gray-400 hover:text-black uppercase group flex items-center">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform inline-block">←</span> {t('nav.back')}
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-24">
        <div className="lg:w-3/5">
          <div className="aspect-[4/5] bg-[#fafafa] line-art-border p-6 mb-8 overflow-hidden group">
            <img 
              src={product.image} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" 
              alt="" 
            />
          </div>
          <div className="grid grid-cols-3 gap-8">
            {/* 使用同类目商品作为详情图预览（模拟效果） */}
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 3).map((p, i) => (
              <div key={i} className="aspect-square bg-gray-50 border border-black/5 p-2 overflow-hidden cursor-pointer hover:border-black transition-all duration-500">
                 <img src={p.image} className="w-full h-full object-cover grayscale opacity-40 hover:opacity-100 hover:scale-110 transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-2/5 flex flex-col justify-center">
          <div className="mb-16">
            <p className="text-[10px] tracking-[0.5em] text-gray-300 uppercase font-bold mb-6 slide-in-from-left duration-700">{product.category[lang]}</p>
            <h1 className="text-5xl font-extralight tracking-tighter mb-8 leading-tight animate-in slide-in-from-bottom-4 duration-500">{product.name[lang]}</h1>
            <p className="text-2xl font-light text-black">¥{product.price}.00</p>
          </div>

          <div className="mb-20">
            <h3 className="text-[10px] font-bold tracking-[0.4em] uppercase mb-8 border-b border-black/5 pb-4">{t('product.intro')}</h3>
            <p className="text-gray-400 text-sm leading-[1.8] font-light mb-12 italic opacity-80">"{product.description[lang]}"</p>
            <ul className="space-y-4">
              {product.details[lang].map((detail, idx) => (
                <li key={idx} className="flex items-center text-[11px] text-gray-400 tracking-widest font-light animate-in fade-in slide-in-from-left-2" style={{ transitionDelay: `${idx * 100}ms` }}>
                  <span className="w-8 h-[1px] bg-black/10 mr-6"></span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {/* Quantity Selector */}
            <div className="flex items-center space-x-8 mb-8">
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-gray-300">{t('product.quantity')}</span>
              <div className="flex border border-black/10 items-center">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-6 py-2 hover:bg-black hover:text-white transition-colors text-lg font-light"
                >-</button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-6 py-2 hover:bg-black hover:text-white transition-colors text-lg font-light"
                >+</button>
              </div>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className="group relative w-full bg-black text-white py-8 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-800 transition-all active:scale-[0.97] overflow-hidden"
            >
              <span className={`flex items-center justify-center transition-all duration-500 ${isAdding ? '-translate-y-12' : 'translate-y-0'}`}>
                <div className="mr-4"><Icons.Cart /></div>
                {t('product.addCart')}
              </span>
              <span className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isAdding ? 'translate-y-0' : 'translate-y-12'}`}>
                {t('product.adding')}
              </span>
            </button>
            
            <button 
              onClick={handleBuyNow}
              className="w-full border border-black/10 py-8 text-[10px] tracking-[0.4em] uppercase hover:bg-black hover:text-white transition-all active:scale-[0.97] font-bold"
            >
              {t('product.buyNow')}
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Section */}
      <div className="mt-40 pt-24 border-t border-black/5">
        <h2 className="text-3xl font-extralight tracking-tighter mb-16">{t('product.related')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="group">
              <div className="aspect-[3/4] line-art-border p-3 mb-6 bg-white overflow-hidden">
                <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt={p.name[lang]} />
              </div>
              <h4 className="text-[11px] tracking-widest font-light mb-2">{p.name[lang]}</h4>
              <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">¥{p.price}.00</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
