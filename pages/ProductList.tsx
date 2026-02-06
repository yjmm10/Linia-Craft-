
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { CategoryKey } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ProductList: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  
  const categories: { key: CategoryKey, label: { zh: string, en: string } }[] = [
    { key: 'all', label: { zh: '全部', en: 'All' } },
    { key: 'stationery', label: { zh: '文具', en: 'Writing' } },
    { key: 'lifestyle', label: { zh: '生活', en: 'Objects' } },
    { key: 'decor', label: { zh: '装饰', en: 'Gallery' } },
    { key: 'apparel', label: { zh: '服饰', en: 'Wear' } }
  ];
  
  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => {
        const categoryMap: Record<string, CategoryKey> = {
          '文具': 'stationery',
          '生活': 'lifestyle',
          '装饰': 'decor',
          '服饰': 'apparel'
        };
        return categoryMap[p.category.zh] === activeCategory;
      });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 min-h-screen animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 gap-12">
        <div className="max-w-xl">
          <h1 className="text-6xl font-extralight tracking-tighter mb-8">{t('shop.title')}</h1>
          <p className="text-gray-400 text-sm font-light tracking-wide">{t('shop.subtitle')}</p>
        </div>
        
        <div className="flex flex-wrap gap-x-10 gap-y-6">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`text-[10px] tracking-[0.4em] uppercase pb-2 transition-all border-b ${
                activeCategory === cat.key ? 'border-black text-black font-bold' : 'border-transparent text-gray-300 hover:text-gray-500'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-24">
          {filteredProducts.map((product) => (
            <Link key={product.id} to={`/product/${product.id}`} className="group relative">
              <div className="aspect-[3/4] overflow-hidden bg-white line-art-border mb-8 p-3 flex items-center justify-center hover-frame-container">
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)]" 
                />
                {/* 悬浮文字标识 */}
                <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                  <span className="text-[9px] tracking-[0.6em] uppercase text-black font-bold bg-white/90 px-6 py-3 border border-black transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                    {t('shop.discover')}
                  </span>
                </div>
              </div>
              <div className="space-y-4 text-center">
                <h3 className="text-sm tracking-widest font-light group-hover:text-black transition-colors">{product.name[lang]}</h3>
                <div className="flex items-center justify-center space-x-4">
                   <div className="h-[1px] w-4 bg-black/10 group-hover:w-8 transition-all duration-700"></div>
                   <span className="text-[10px] font-bold text-gray-300 group-hover:text-black transition-colors">¥{product.price}</span>
                   <div className="h-[1px] w-4 bg-black/10 group-hover:w-8 transition-all duration-700"></div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-60 text-center border-y border-black/5">
          <p className="text-gray-300 text-sm tracking-[0.2em] font-light italic">{t('shop.empty')}</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
