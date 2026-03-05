
import { Product, Article } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: { zh: '《时光》手账本', en: 'Time: Journal Notebook' },
    category: { zh: '文具', en: 'Stationery' },
    price: 88,
    image: 'https://s.alicdn.com/@sc04/kf/Hb1fb45a689bc484a9db6738c3bf16d3f1.png?avif=close&webp=close',
    description: { 
      zh: '记录生活的点滴，留住时光的痕迹。采用优质书写纸，书写流畅不洇墨，为你的灵感提供最舒适的栖息地。', 
      en: 'Record the bits and pieces of life, keep the traces of time. Using high-quality writing paper, smooth writing without ink bleeding, providing the most comfortable habitat for your inspiration.' 
    },
    details: {
      zh: ['100g道林纸', 'PU皮封面', '自带书签带', '180度平摊'],
      en: ['100g Dowling Paper', 'PU Leather Cover', 'Bookmark Ribbon', '180° Lay-flat']
    }
  },
  {
    id: '2',
    name: { zh: '《山川》和纸胶带', en: 'Mountains: Washi Tape' },
    category: { zh: '文具', en: 'Stationery' },
    price: 25,
    image: 'https://plus.unsplash.com/premium_photo-1683309561356-52162838f7c4?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: { 
      zh: '将山川湖海的色彩凝结于指尖。多层印刷工艺，色彩饱满，撕取方便，为你的手账和生活增添一抹亮色。', 
      en: 'Condense the colors of mountains and seas at your fingertips. Multi-layer printing process, full color, easy to tear, adding a touch of brightness to your journal and life.' 
    },
    details: {
      zh: ['日本和纸', '特殊油墨', '自带离型纸', '30mm宽'],
      en: ['Japanese Washi', 'Special Ink', 'Release Paper', '30mm Width']
    }
  },
  {
    id: '3',
    name: { zh: '《墨韵》钢笔礼盒', en: 'Ink: Fountain Pen Set' },
    category: { zh: '文具', en: 'Stationery' },
    price: 268,
    image: 'https://images.unsplash.com/photo-1632180807484-776f583dff9b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: { 
      zh: '经典设计，书写顺滑。黄铜笔身，随着使用时间的推移，会呈现出独特的复古质感，见证你的每一次书写。', 
      en: 'Classic design, smooth writing. Brass body, over time, will present a unique vintage texture, witnessing your every writing.' 
    },
    details: {
      zh: ['F尖/M尖可选', '黄铜笔身', '附赠墨水', '礼盒包装'],
      en: ['F/M Nib Optional', 'Brass Body', 'Ink Included', 'Gift Box']
    }
  },
  {
    id: '4',
    name: { zh: '《随行》帆布袋', en: 'Go: Canvas Tote' },
    category: { zh: '服饰', en: 'Apparel' },
    price: 68,
    image: 'https://images.unsplash.com/photo-1548863227-3af567fc3b27?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: { 
      zh: '简约设计，大容量收纳。加厚帆布材质，耐磨耐用，无论是通勤还是购物，都是你的理想伴侣。', 
      en: 'Minimalist design, large capacity storage. Thickened canvas material, wear-resistant and durable, whether commuting or shopping, it is your ideal companion.' 
    },
    details: {
      zh: ['16安帆布', '内设拉链袋', '加宽肩带', '环保印染'],
      en: ['16oz Canvas', 'Inner Zipper Pocket', 'Wide Strap', 'Eco-friendly Dye']
    }
  },
  {
    id: '5',
    name: { zh: '《叶脉》金属书签', en: 'Leaf: Metal Bookmark' },
    category: { zh: '文具', en: 'Stationery' },
    price: 32,
    image: 'https://s.alicdn.com/@sc04/kf/H82fae0e6bd9442e6aa23bafdbdfee444t.jpg?avif=close&webp=close',
    description: { 
      zh: '精细蚀刻工艺，还原叶脉的细腻纹理。轻薄精致，不伤书页，让阅读的暂停也充满诗意。', 
      en: 'Fine etching process, restoring the delicate texture of leaf veins. Thin and exquisite, not damaging book pages, making the pause of reading full of poetry.' 
    },
    details: {
      zh: ['黄铜材质', '蚀刻工艺', '流苏挂饰', '精美卡纸'],
      en: ['Brass Material', 'Etching Process', 'Tassel Ornament', 'Exquisite Card']
    }
  },
  {
    id: '6',
    name: { zh: '《温润》马克杯', en: 'Warmth: Ceramic Mug' },
    category: { zh: '生活', en: 'Lifestyle' },
    price: 58,
    image: 'https://s.alicdn.com/@sc04/kf/H3aec110114974987be21cbfecf00932dS.jpg?avif=close&webp=close',
    description: { 
      zh: '手工拉坯，温润如玉。人体工学手柄设计，握感舒适，让喝水成为一种享受，温暖你的每一个日常。', 
      en: 'Hand-thrown, warm as jade. Ergonomic handle design, comfortable grip, making drinking water an enjoyment, warming your every day.' 
    },
    details: {
      zh: ['高温陶瓷', '手工施釉', '微波炉可用', '350ml容量'],
      en: ['High-temp Ceramic', 'Hand-glazed', 'Microwave Safe', '350ml Capacity']
    }
  },
  {
    id: '7',
    name: { zh: '《岁序》桌面日历', en: 'Order: Desk Calendar' },
    category: { zh: '装饰', en: 'Decor' },
    price: 45,
    image: 'https://plus.unsplash.com/premium_photo-1759861657410-0fb338d8a649?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: { 
      zh: '极简设计，不仅是日历，更是桌面的艺术品。优质特种纸，手感细腻，记录时光的流转。', 
      en: 'Minimalist design, not just a calendar, but a desktop artwork. High-quality special paper, delicate touch, recording the flow of time.' 
    },
    details: {
      zh: ['特种纸张', '实木底座', '烫金工艺', '月度计划'],
      en: ['Special Paper', 'Solid Wood Base', 'Foil Stamping', 'Monthly Plan']
    }
  },
  {
    id: '8',
    name: { zh: '《静谧》香薰蜡烛', en: 'Serenity: Scented Candle' },
    category: { zh: '生活', en: 'Lifestyle' },
    price: 128,
    image: 'https://images.unsplash.com/photo-1634779846593-ad47a8f98b5d?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: { 
      zh: '天然大豆蜡，植物精油调香。点燃一盏烛光，享受片刻的宁静与放松，舒缓一天的疲惫。', 
      en: 'Natural soy wax, plant essential oil blending. Light a candle, enjoy a moment of tranquility and relaxation, soothe the fatigue of the day.' 
    },
    details: {
      zh: ['天然大豆蜡', '植物精油', '无铅棉芯', '燃烧约40小时'],
      en: ['Natural Soy Wax', 'Plant Essential Oil', 'Lead-free Wick', 'Burn ~40 Hours']
    }
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: { zh: '手账：记录生活的仪式感', en: 'Journaling: A Ritual of Life' },
    excerpt: { 
      zh: '在快节奏的现代生活中，用手账记录点滴，是一种难得的慢生活体验。', 
      en: 'In the fast-paced modern life, recording bits and pieces with a journal is a rare slow living experience.' 
    },
    content: {
      zh: `
        <p>在这个数字化时代，我们习惯了用手机拍照、用键盘打字。但有些记忆，只有笔尖触碰纸张时才能真正留存。</p>
        <p>手账，不仅仅是记录日程的工具，更是一个与自己对话的空间。翻开《时光》手账本，纸张的触感让人心静。贴上一段《山川》和纸胶带，仿佛将远方的风景也收藏进了这一方天地。</p>
        <p>每天花十分钟，记录下今天的小确幸，或是反思一下不足。这些看似微不足道的瞬间，连缀起来，就是我们独一无二的人生。</p>
        <p>让手账成为你生活的一部分，找回那份久违的仪式感。</p>
      `,
      en: `
        <p>In this digital age, we are used to taking photos with phones and typing with keyboards. But some memories can only be truly preserved when the pen tip touches the paper.</p>
        <p>Journaling is not just a tool for scheduling, but a space for dialogue with oneself. Opening the "Time" journal notebook, the touch of the paper calms the mind. Pasting a strip of "Mountains" washi tape seems to collect the scenery of distant places into this small world.</p>
        <p>Spend ten minutes every day recording today's little happiness or reflecting on shortcomings. These seemingly insignificant moments, when connected, form our unique lives.</p>
        <p>Let journaling become a part of your life and retrieve that long-lost sense of ritual.</p>
      `
    },
    image: 'https://cdnfile.sspai.com/editor/u_/ctihh95b34tb5b59aotg.jpeg?imageView2/2/w/1120/q/90/interlace/1/ignore-error/1/format/webp',
    date: '2024.05.20',
    author: { zh: '林一', en: 'Lin Yi' }
  },
  {
    id: '2',
    title: { zh: '书写的温度', en: 'The Warmth of Writing' },
    excerpt: { 
      zh: '键盘敲击的清脆无法替代钢笔划过纸面的沙沙声，那是思想流淌的声音。', 
      en: 'The crisp sound of keyboard typing cannot replace the rustling sound of a fountain pen across paper, which is the sound of flowing thoughts.' 
    },
    content: {
      zh: `
        <p>你有多久没有提笔写字了？</p>
        <p>在效率至上的今天，书写似乎成了一种奢侈。但当我们拿起《墨韵》钢笔，看着墨水缓缓流淌，那种掌控感和专注感是键盘无法给予的。</p>
        <p>黄铜笔身随着时间的推移，会留下使用者的印记，变得温润而有质感。每一次书写，都是一次情感的宣泄。无论是写给朋友的信，还是写给自己的备忘录，字里行间都充满了温度。</p>
        <p>重拾书写，感受文字的力量。</p>
      `,
      en: `
        <p>How long has it been since you picked up a pen to write?</p>
        <p>In today's efficiency-first world, writing seems to have become a luxury. But when we pick up the "Ink" fountain pen and watch the ink flow slowly, that sense of control and focus is something keyboards cannot give.</p>
        <p>The brass body will leave the user's mark over time, becoming warm and textured. Every writing is an emotional outlet. Whether it's a letter to a friend or a memo to yourself, the lines are full of warmth.</p>
        <p>Pick up writing again and feel the power of words.</p>
      `
    },
    image: 'https://pica.zhimg.com/v2-af52b4ecc8b7b31a36e1dbb5f790b7ac_1440w.jpg',
    date: '2024.04.15',
    author: { zh: '苏木', en: 'Su Mu' }
  },
  {
    id: '3',
    title: { zh: '居家美学：从一杯咖啡开始', en: 'Home Aesthetics: Starting with a Cup of Coffee' },
    excerpt: { 
      zh: '生活的质感往往隐藏在细节之中，一个温润的马克杯，一盏摇曳的烛光。', 
      en: 'The texture of life is often hidden in details, a warm mug, a flickering candle light.' 
    },
    content: {
      zh: `
        <p>家，是我们最放松的港湾。如何提升居家生活的幸福感？或许不需要大动干戈的装修，只需要一些精致的小物。</p>
        <p>清晨，用《温润》马克杯冲一杯香浓的咖啡，手掌感受着陶瓷的温度，开启活力的一天。夜晚，点燃《静谧》香薰蜡烛，看着烛光摇曳，闻着淡淡的植物清香，卸下一身的疲惫。</p>
        <p>这些看似不起眼的日常文创，却能点亮生活的角落，让平凡的日子也闪闪发光。</p>
        <p>用心生活，发现身边的美。</p>
      `,
      en: `
        <p>Home is our most relaxing harbor. How to improve the happiness of home life? Perhaps no major renovation is needed, just some exquisite small objects.</p>
        <p>In the morning, brew a cup of aromatic coffee with the "Warmth" mug, feel the temperature of the ceramic with your palm, and start a vibrant day. At night, light the "Serenity" scented candle, watch the candlelight flicker, smell the faint plant fragrance, and unload the fatigue of the day.</p>
        <p>These seemingly inconspicuous daily cultural and creative products can light up the corners of life and make ordinary days sparkle.</p>
        <p>Live with heart and discover the beauty around you.</p>
      `
    },
    image: 'https://s.alicdn.com/@sc04/kf/He1b97e3fec034248b1d53fbae1c95d6cx.png?avif=close&webp=close',
    date: '2024.03.10',
    author: { zh: '陈墨', en: 'Chen Mo' }
  }
];

export const Icons = {
  Cart: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
    </svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={0.8} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  )
};
