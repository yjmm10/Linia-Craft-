
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { ARTICLES } from '../constants';

const Journal: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-in fade-in duration-700">
      <div className="mb-32 text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-extralight tracking-tighter mb-8">{t('journal.title')}</h1>
        <div className="w-12 h-px bg-black mx-auto mb-8"></div>
        <p className="text-gray-400 text-sm font-light tracking-wide">{t('journal.subtitle')}</p>
      </div>

      <div className="space-y-32">
        {ARTICLES.map((article, index) => (
          <div key={article.id} className={`flex flex-col md:flex-row gap-16 items-center group ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            {/* Image Trigger */}
            <Link 
              to={`/journal/${article.id}`} 
              className="w-full md:w-1/2 overflow-hidden hover-frame-container cursor-pointer block"
              aria-label={`Read ${article.title[lang]}`}
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title[lang]} 
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                />
              </div>
            </Link>
            
            <div className="w-full md:w-1/2 flex flex-col justify-center items-start text-left">
              <span className="text-[10px] tracking-[0.4em] text-gray-300 font-bold mb-6 block">{article.date}</span>
              
              {/* Title Trigger */}
              <Link to={`/journal/${article.id}`} className="block">
                <h2 className="text-3xl font-light tracking-tight mb-8 leading-snug hover:underline decoration-1 underline-offset-8 cursor-pointer transition-colors hover:text-gray-600">
                  {article.title[lang]}
                </h2>
              </Link>
              
              <p className="text-gray-400 text-sm leading-loose font-light mb-10 max-w-md">
                {article.excerpt[lang]}
              </p>
              
              {/* Read Full Text Trigger */}
              <Link 
                to={`/journal/${article.id}`} 
                className="inline-flex items-center text-[10px] tracking-[0.3em] uppercase border-b border-black/20 pb-2 hover:border-black hover:text-black transition-all group-hover:border-black/50"
              >
                {t('journal.readMore')}
                <span className="opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-2 transition-all duration-500">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Journal;
