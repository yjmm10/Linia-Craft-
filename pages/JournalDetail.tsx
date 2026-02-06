
import React, { useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ARTICLES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const JournalDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const article = ARTICLES.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!article) return null;

  return (
    <div className="animate-in fade-in duration-1000 bg-white">
      {/* Navigation Bar for Article */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex justify-between items-center sticky top-0 bg-white/95 backdrop-blur-sm z-40 transition-all border-b border-black/5">
        <Link to="/journal" className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-400 hover:text-black flex items-center group">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> {t('nav.back')}
        </Link>
        <div className="flex items-center gap-4">
           <span className="text-[10px] tracking-[0.2em] uppercase text-black font-bold border border-black px-2 py-1">
             LINIA JOURNAL
           </span>
        </div>
      </div>

      {/* Article Header (Title at Top) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="flex justify-center items-center gap-4 text-[10px] tracking-[0.4em] uppercase text-gray-400 font-bold mb-8 animate-in slide-in-from-bottom-4 duration-700">
            <span>{article.date}</span>
            <span className="w-8 h-px bg-gray-200"></span>
            <span>{article.author[lang]}</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extralight tracking-tighter leading-[1.1] mb-12 text-black animate-in slide-in-from-bottom-6 duration-1000">
            {article.title[lang]}
        </h1>
        <p className="text-sm md:text-base font-light text-gray-500 italic max-w-2xl mx-auto leading-relaxed border-l-2 border-black/5 pl-6 text-left md:text-center md:border-l-0 md:pl-0 animate-in slide-in-from-bottom-8 duration-1000 delay-200">
            {article.excerpt[lang]}
        </p>
      </div>

      {/* Hero Image */}
      <div className="w-full h-[50vh] md:h-[70vh] overflow-hidden mb-20 group relative">
        <img 
          src={article.image} 
          alt={article.title[lang]} 
          className="w-full h-full object-cover grayscale opacity-90 transition-all duration-[2s] ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
        />
        <div className="absolute inset-0 border-y border-black/5 pointer-events-none"></div>
      </div>

      {/* Content Container */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-40">
        {/* Article Body */}
        <article className="prose prose-stone max-w-none">
          <div 
            className="text-base md:text-lg font-light leading-[2.2] tracking-wide text-gray-800 space-y-10 first-letter:text-7xl first-letter:font-thin first-letter:float-left first-letter:mr-4 first-letter:mt-[-16px] first-letter:leading-none selection:bg-black selection:text-white"
            dangerouslySetInnerHTML={{ __html: article.content[lang] }}
          />
        </article>

        {/* Footer / Signature */}
        <div className="mt-32 pt-12 border-t border-black/5 flex flex-col items-center">
          <div className="w-2 h-2 bg-black rotate-45 mb-6"></div>
          <p className="text-[10px] tracking-[0.4em] uppercase font-bold text-gray-300">End</p>
        </div>

        {/* Read Next Navigation */}
        <div className="mt-24">
          <h3 className="text-center text-[10px] tracking-[0.4em] uppercase font-bold text-black mb-12">Read Next</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ARTICLES.filter(a => a.id !== article.id).slice(0, 2).map(nextArticle => (
              <Link key={nextArticle.id} to={`/journal/${nextArticle.id}`} className="group block bg-gray-50 hover:bg-white border border-transparent hover:border-black/5 p-8 transition-all duration-500">
                <div className="text-[10px] tracking-[0.3em] uppercase text-gray-300 font-bold mb-6 group-hover:text-black transition-colors">{nextArticle.date}</div>
                <h3 className="text-lg font-light tracking-tight group-hover:underline decoration-1 underline-offset-4 mb-4 leading-snug min-h-[3rem]">
                  {nextArticle.title[lang]}
                </h3>
                <div className="flex items-center text-[10px] tracking-widest text-gray-400 group-hover:text-black transition-colors">
                  <span>READ STORY</span>
                  <span className="ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalDetail;
