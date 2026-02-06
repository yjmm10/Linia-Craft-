
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Icons } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [cartAnimate, setCartAnimate] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const { cartCount, isNotifying, setIsCartOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (cartCount > 0) {
      setCartAnimate(true);
      const timer = setTimeout(() => setCartAnimate(false), 500);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.shop'), path: '/shop' },
    { name: t('nav.journal'), path: '/journal' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-black/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-light tracking-tighter flex items-center group">
              <span className="border border-black px-2 py-0.5 mr-2 group-hover:bg-black group-hover:text-white transition-all duration-500 ease-out">L</span>
              <span className="tracking-[0.2em] text-lg font-normal">LINIA</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[11px] tracking-[0.3em] uppercase transition-all duration-300 hover:text-black hover:translate-y-[-1px] ${
                  isActive(link.path) ? 'text-black font-semibold' : 'text-gray-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-3 text-[10px] tracking-widest text-gray-300 font-bold border-r border-gray-100 pr-6 mr-2">
              <button 
                onClick={() => setLang('zh')}
                className={`hover:text-black transition-colors ${lang === 'zh' ? 'text-black' : ''}`}
              >ZH</button>
              <span className="opacity-30">/</span>
              <button 
                onClick={() => setLang('en')}
                className={`hover:text-black transition-colors ${lang === 'en' ? 'text-black' : ''}`}
              >EN</button>
            </div>
            
            <button 
              onClick={() => navigate('/login')}
              className="p-2 hover:opacity-60 transition-all duration-300 active:scale-90"
            >
              <Icons.User />
            </button>

            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:opacity-60 transition-all duration-300 active:scale-90"
            >
              <div className={`transition-transform duration-500 ${cartAnimate ? 'scale-125' : 'scale-100'}`}>
                <Icons.Cart />
              </div>
              {cartCount > 0 && (
                <span className={`absolute top-0 right-0 text-[9px] bg-black text-white w-4 h-4 rounded-full flex items-center justify-center font-bold transition-all duration-500 ${cartAnimate ? 'bg-zinc-600' : 'bg-black'}`}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <button onClick={() => setIsCartOpen(true)} className="text-black p-2 relative">
                <Icons.Cart />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                )}
             </button>
             <button onClick={() => setIsOpen(!isOpen)} className="text-black p-2">
               <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
               </svg>
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-0 w-full bg-white border-b border-black/5 p-4 flex flex-col space-y-4 animate-in slide-in-from-top-4">
           {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-sm tracking-[0.2em] uppercase py-2 border-b border-gray-50"
              >
                {link.name}
              </Link>
           ))}
           <div className="flex gap-4 pt-2">
             <button onClick={() => { setLang('zh'); setIsOpen(false); }} className={lang === 'zh' ? 'font-bold' : 'text-gray-400'}>ZH</button>
             <button onClick={() => { setLang('en'); setIsOpen(false); }} className={lang === 'en' ? 'font-bold' : 'text-gray-400'}>EN</button>
             <div className="flex-grow"></div>
             <Link to="/login" onClick={() => setIsOpen(false)} className="text-sm font-bold">LOGIN</Link>
           </div>
        </div>
      )}

      {/* Toast Notification */}
      <div className={`fixed top-28 right-8 z-[60] bg-black text-white px-6 py-3 text-[10px] tracking-widest uppercase pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isNotifying ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
        {lang === 'zh' ? '已收藏至清单' : 'Added to collection'}
      </div>
    </nav>
  );
};

export default Navbar;
