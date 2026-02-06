
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { zh: '首页', en: 'Home' },
  'nav.shop': { zh: '文创商店', en: 'Store' },
  'nav.journal': { zh: '文化志', en: 'Journal' },
  'nav.contact': { zh: '关于/联系', en: 'About' },
  'nav.index': { zh: '首页', en: 'INDEX' },
  'nav.back': { zh: '返回', en: 'BACK' },
  
  // Hero & Home
  'hero.subtitle': { zh: '2024 夏季系列现已发布', en: 'Summer 2024 Collection' },
  'hero.cta': { zh: '立即探索', en: 'Explore Now' },
  'home.philosophy.title': { zh: '设计，是去除冗余后的精髓留存', en: 'Design is the essence left after removing the redundant' },
  'home.philosophy.desc': { zh: '在 LINIA CRAFT，我们将“线”视为万物之始。每一件产品都经过繁复的减法设计，直到只剩下最核心的美学表达与实用功能。', en: 'At LINIA CRAFT, we see the "line" as the beginning of all things. Every piece undergoes rigorous subtractive design until only the core aesthetic and utility remain.' },
  'home.featured': { zh: '精选系列', en: 'Featured' },
  'home.browse': { zh: '浏览全部', en: 'Browse Collection' },
  'home.viewDetails': { zh: '查看详情', en: 'View Details' },
  
  // Keywords & Values
  'keyword.craft': { zh: '匠心', en: 'Craft' },
  'keyword.craft.desc': { zh: '拒绝工业流水线的冰冷复制，坚持每一道工序的手作温度。', en: 'Rejecting cold industrial replication in favor of the warmth of handmade processes.' },
  'keyword.heritage': { zh: '传承', en: 'Heritage' },
  'keyword.heritage.desc': { zh: '从宋代极简美学中汲取灵感，让古老技艺在当下重获新生。', en: 'Drawing inspiration from Song Dynasty aesthetics, revitalizing ancient crafts for today.' },
  'keyword.aesthetic': { zh: '美学', en: 'Aesthetic' },
  'keyword.aesthetic.desc': { zh: '留白不仅是空间的艺术，更是心灵的休憩。少即是多。', en: 'Negative space is not just art, but a rest for the soul. Less is more.' },
  'keyword.modernity': { zh: '现代', en: 'Modernity' },
  'keyword.modernity.desc': { zh: '用当代的几何语言重构传统，创造符合现代生活节奏的器物。', en: 'Reconstructing tradition with geometry to create objects for modern rhythms.' },

  // Shop
  'shop.title': { zh: '文创商店', en: 'Curation' },
  'shop.subtitle': { zh: '在这里，发现日常物品中的诗意。', en: 'Discover the poetry within everyday objects.' },
  'shop.empty': { zh: '暂时没有相关产品。', en: 'No products found in this category.' },
  'shop.discover': { zh: '探索', en: 'Discover' },
  
  // Product Detail
  'product.intro': { zh: '产品介绍', en: 'The Narrative' },
  'product.quantity': { zh: '数量', en: 'Quantity' },
  'product.addCart': { zh: '加入购物车', en: 'Add to Collection' },
  'product.adding': { zh: '正在加入...', en: 'Adding...' },
  'product.buyNow': { zh: '立即购买', en: 'Order Now' },
  'product.related': { zh: '您可能还会喜欢', en: 'Curated Recommendations' },
  'product.processing': { zh: '正在处理订单', en: 'Processing Order' },
  
  // Cart
  'cart.title': { zh: '您的甄选', en: 'Your Collection' },
  'cart.empty': { zh: '您的购物袋是空的', en: 'Your collection is empty' },
  'cart.subtotal': { zh: '小计', en: 'Subtotal' },
  'cart.checkout': { zh: '前往结算', en: 'Proceed to Checkout' },
  'cart.remove': { zh: '移除', en: 'Remove' },

  // Login
  'auth.title': { zh: '会员登录', en: 'Member Access' },
  'auth.welcome': { zh: '欢迎回来', en: 'Welcome Back' },
  'auth.email': { zh: '电子邮箱', en: 'Email' },
  'auth.password': { zh: '密码', en: 'Password' },
  'auth.submit': { zh: '登录', en: 'Sign In' },
  'auth.toggle.register': { zh: '没有账号？注册', en: 'No account? Register' },
  'auth.toggle.login': { zh: '已有账号？登录', en: 'Has account? Sign In' },

  // Journal
  'journal.title': { zh: '文化志', en: 'The Journal' },
  'journal.subtitle': { zh: '关于工艺、生活与美学的思考', en: 'Thoughts on craft, life, and aesthetics' },
  'journal.readMore': { zh: '阅读全文', en: 'Read Story' },
  
  // Contact
  'contact.title': { zh: '联系我们', en: 'Contact Us' },
  'contact.form.name': { zh: '您的姓名', en: 'Full Name' },
  'contact.form.email': { zh: '电子邮箱', en: 'Email Address' },
  'contact.form.message': { zh: '留言内容', en: 'Message' },
  'contact.form.submit': { zh: '发送消息', en: 'Send Inquiry' },
  'contact.studio': { zh: '上海工作室', en: 'Shanghai Studio' }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('zh');

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
