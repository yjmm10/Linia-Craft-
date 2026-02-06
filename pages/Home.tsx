
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, Icons } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

// 优化后的图像组件
const ImageWithLoader: React.FC<{ src: string, className: string, alt?: string }> = ({ src, className, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  const optimizedSrc = `${src.split('?')[0]}?auto=format&fit=crop&q=60&w=800`;

  return (
    <div className="relative w-full h-full overflow-hidden">
      {!isLoaded && (
        <div className="absolute inset-0 z-0 bg-white flex items-start justify-center">
          <div className="scan-line"></div>
        </div>
      )}
      <img
        src={optimizedSrc}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-all duration-[1s] ease-out ${
          isLoaded ? 'opacity-90 blur-0 grayscale' : 'opacity-0 blur-sm grayscale'
        } group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110`}
      />
    </div>
  );
};

// 抽象线性图标组件
const FeatureIcons = {
  Craft: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-6 h-6">
      <path d="M12 4V20M4 12H20" />
      <circle cx="12" cy="12" r="8" />
    </svg>
  ),
  Heritage: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-6 h-6">
      <path d="M12 2L2 22H22L12 2Z" />
      <path d="M12 6V18" />
    </svg>
  ),
  Aesthetic: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-6 h-6">
      <circle cx="8" cy="8" r="6" />
      <circle cx="16" cy="16" r="6" />
    </svg>
  ),
  Modernity: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8" className="w-6 h-6">
      <rect x="3" y="3" width="18" height="18" />
      <path d="M3 3L21 21" />
    </svg>
  )
};

const Home: React.FC = () => {
  const { lang, t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      title: { zh: '墨线勾勒 / 东方新境', en: 'Lines Defined / Eastern Vision' },
      subtitle: { zh: '2024 夏季系列现已发布', en: 'Collection Summer 2024' },
      image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=75&w=1600',
    },
    {
      title: { zh: '极简主义的文具革命', en: 'The Minimalist Narrative' },
      subtitle: { zh: '回归书写的纯粹乐趣', en: 'Essential Stationery for Daily Rituals' },
      image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&q=75&w=1600',
    }
  ];

  const keywords = [
    { key: 'craft', icon: FeatureIcons.Craft },
    { key: 'heritage', icon: FeatureIcons.Heritage },
    { key: 'aesthetic', icon: FeatureIcons.Aesthetic },
    { key: 'modernity', icon: FeatureIcons.Modernity }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="animate-in fade-in duration-1000">
      <section className="relative h-[90vh] overflow-hidden bg-[#fafafa]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              index === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/5"></div>
            <img 
              src={slide.image} 
              className="w-full h-full object-cover grayscale opacity-80" 
              alt="" 
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 flex items-center justify-center text-center">
              <div className="max-w-5xl px-4">
                <p className="text-black text-[10px] tracking-[0.6em] uppercase mb-8 animate-in slide-in-from-bottom-4 duration-700">
                  {slide.subtitle[lang]}
                </p>
                <h1 className="text-black text-6xl md:text-8xl font-extralight tracking-tighter mb-12 leading-[1.1] animate-in slide-in-from-bottom-8 duration-1000">
                  {slide.title[lang]}
                </h1>
                <Link to="/shop" className="inline-flex items-center space-x-6 border border-black/20 px-12 py-6 group hover:bg-black hover:text-white transition-all duration-500">
                  <span className="text-[10px] font-bold tracking-[0.4em] uppercase">{t('hero.cta')}</span>
                  <div className="transform group-hover:translate-x-2 transition-transform"><Icons.ArrowRight /></div>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="py-40 px-4 max-w-7xl mx-auto border-b border-black/5">
        <div className="text-center mb-24">
          <h2 className="text-3xl md:text-4xl font-light tracking-tighter mb-8 leading-snug">
            {t('home.philosophy.title')}
          </h2>
          <p className="text-gray-400 text-sm leading-[2] max-w-2xl mx-auto font-light">
            {t('home.philosophy.desc')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 px-4 md:px-0">
           {keywords.map(({ key, icon: IconComponent }) => (
             <div key={key} className="flex flex-col items-center text-center group">
                {/* 图标容器 */}
                <div className="w-16 h-16 mb-8 border border-black/5 rounded-full flex items-center justify-center group-hover:border-black/30 group-hover:scale-110 transition-all duration-700">
                   <IconComponent />
                </div>
                
                {/* 标题 */}
                <h3 className="text-sm font-bold tracking-[0.3em] uppercase mb-4 group-hover:text-black transition-colors">
                  {t(`keyword.${key}`)}
                </h3>
                
                {/* 装饰线 */}
                <div className="w-px h-6 bg-black/10 mb-6 group-hover:h-12 group-hover:bg-black/30 transition-all duration-700"></div>
                
                {/* 描述文字 */}
                <p className="text-xs text-gray-400 leading-relaxed font-light max-w-[200px] group-hover:text-gray-600 transition-colors">
                  {t(`keyword.${key}.desc`)}
                </p>
             </div>
           ))}
        </div>
      </section>

      <section className="py-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-24">
            <h2 className="text-5xl font-extralight tracking-tighter">{t('home.featured')}</h2>
            <Link to="/shop" className="text-[10px] tracking-[0.4em] text-gray-400 hover:text-black transition-colors uppercase border-b border-black/5 pb-2">
              {t('home.browse')} →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {PRODUCTS.slice(0, 2).map((product) => (
              <Link key={product.id} to={`/product/${product.id}`} className="group block">
                <div className="aspect-[4/5] bg-white line-art-border mb-8 relative hover-frame-container overflow-hidden p-2">
                   <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all z-10 pointer-events-none"></div>
                   
                   <ImageWithLoader 
                    src={product.image} 
                    className="w-full h-full object-cover" 
                    alt={product.name[lang]}
                   />
                   
                   <div className="absolute bottom-10 left-10 z-30 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
                      <span className="text-[10px] tracking-[0.3em] font-bold text-black bg-white px-4 py-2 border border-black uppercase">
                        {t('home.viewDetails')}
                      </span>
                   </div>
                </div>
                <div className="flex justify-between items-baseline group-hover:px-2 transition-all duration-500">
                   <h3 className="text-lg font-light tracking-tight">{product.name[lang]}</h3>
                   <span className="text-xs text-gray-400 font-bold tracking-widest">¥{product.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
