
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { lang, t } = useLanguage();
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-40 min-h-screen animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
        <div className="flex flex-col justify-center">
          <h1 className="text-6xl font-extralight tracking-tighter mb-12">{t('contact.title')}</h1>
          <p className="text-gray-400 text-sm leading-[2] mb-16 font-light max-w-md">
            {lang === 'zh' 
              ? '我们的作品集正在寻找共鸣。如果您有任何关于设计、合作或产品的问题，欢迎随时垂询。'
              : 'Our collection is seeking resonance. For any inquiries regarding design, collaboration, or curated pieces, please reach out to our studio.'}
          </p>
          
          <div className="space-y-16">
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-gray-300">{t('contact.studio')}</h3>
              <p className="text-sm text-black font-light tracking-wide">Xuhui Art District 101, Shanghai</p>
              <p className="text-xs text-gray-400 mt-2 tracking-widest font-bold">+86 21 8888 6666</p>
            </div>
            
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.4em] uppercase mb-6 text-gray-300">STUDIO EMAIL</h3>
              <p className="text-sm text-black font-light underline decoration-black/10 underline-offset-8">hello@liniacraft.com</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center">
          <div className="w-full bg-[#f9f9f9] p-12 md:p-20 line-art-border">
            {submitted ? (
              <div className="py-24 text-center animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 border border-black/10 rounded-full flex items-center justify-center mx-auto mb-10">
                   <div className="w-10 h-10 border border-black/60 rotate-45"></div>
                </div>
                <h3 className="text-2xl font-light tracking-tight mb-4">Transmission Successful</h3>
                <p className="text-[10px] text-gray-400 tracking-[0.4em] uppercase font-bold">Expect a reply within 48 hours</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="relative group">
                  <label className="block text-[9px] tracking-[0.4em] uppercase mb-4 text-gray-300 font-bold group-focus-within:text-black transition-colors">{t('contact.form.name')}</label>
                  <input 
                    required
                    type="text" 
                    className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-black transition-all text-sm font-light"
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div className="relative group">
                  <label className="block text-[9px] tracking-[0.4em] uppercase mb-4 text-gray-300 font-bold group-focus-within:text-black transition-colors">{t('contact.form.email')}</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-black transition-all text-sm font-light"
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                  />
                </div>
                <div className="relative group">
                  <label className="block text-[9px] tracking-[0.4em] uppercase mb-4 text-gray-300 font-bold group-focus-within:text-black transition-colors">{t('contact.form.message')}</label>
                  <textarea 
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-black/10 py-4 outline-none focus:border-black transition-all text-sm font-light resize-none"
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-black text-white py-8 text-[10px] tracking-[0.4em] uppercase hover:bg-zinc-800 transition-colors font-bold"
                >
                  {t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>
          <div className="absolute -top-12 -right-12 w-48 h-48 border border-black/[0.03] z-[-1] rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
