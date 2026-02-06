
export interface LocalizedString {
  zh: string;
  en: string;
}

export interface Product {
  id: string;
  name: LocalizedString;
  category: LocalizedString;
  price: number;
  image: string;
  description: LocalizedString;
  details: {
    zh: string[];
    en: string[];
  };
}

export interface Article {
  id: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString; // Supports HTML paragraphs
  image: string;
  date: string;
  author: LocalizedString;
}

export type CategoryKey = 'all' | 'stationery' | 'lifestyle' | 'decor' | 'apparel';
export type Language = 'zh' | 'en';
