
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 animate-in fade-in duration-700">
      <div className="w-full max-w-md">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extralight tracking-tighter mb-4">
            {isLogin ? t('auth.title') : t('auth.toggle.register')}
          </h1>
          <p className="text-xs text-gray-400 tracking-[0.2em] uppercase">
            {isLogin ? t('auth.welcome') : 'Join the community'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10 relative">
          <div className="relative group">
            <input 
              type="email" 
              required
              className="w-full bg-transparent border-b border-black/10 py-3 outline-none focus:border-black transition-all text-sm font-light placeholder-transparent peer"
              placeholder="Email"
              id="email"
            />
            <label 
              htmlFor="email"
              className="absolute left-0 -top-3.5 text-[10px] text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-300 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-black peer-focus:text-[10px] tracking-widest uppercase"
            >
              {t('auth.email')}
            </label>
          </div>

          <div className="relative group">
            <input 
              type="password" 
              required
              className="w-full bg-transparent border-b border-black/10 py-3 outline-none focus:border-black transition-all text-sm font-light placeholder-transparent peer"
              placeholder="Password"
              id="password"
            />
            <label 
              htmlFor="password"
              className="absolute left-0 -top-3.5 text-[10px] text-gray-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-300 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-black peer-focus:text-[10px] tracking-widest uppercase"
            >
              {t('auth.password')}
            </label>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {loading ? (
              <div className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              isLogin ? t('auth.submit') : t('auth.toggle.register')
            )}
          </button>
        </form>

        <div className="mt-12 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] text-gray-400 hover:text-black tracking-widest border-b border-transparent hover:border-black transition-all pb-1 uppercase"
          >
            {isLogin ? t('auth.toggle.register') : t('auth.toggle.login')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
