
import React from 'react';
import { Product, Article } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: { zh: '《素笺》古法线装宣纸本', en: 'Sujian: Ancient Thread-Bound Xuan Notebook' },
    category: { zh: '文具', en: 'Stationery' },
    price: 128,
    image: 'https://images.unsplash.com/photo-1519682577862-22b62b24e491?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '甄选安徽泾县古法宣纸，复刻宋代线装书韵。纸张如玉般温润，墨韵层次分明，为书写留存最原始的呼吸感，让每一次落笔都成为与历史的对话。', 
      en: 'Selected ancient Xuan paper from Jing County, echoing Song Dynasty binding aesthetics. The jade-like texture and distinct ink absorption preserve the primal breath of writing, making every stroke a dialogue with history.' 
    },
    details: {
      zh: ['非遗古法宣纸', '纯手工锁线装订', '无酸纸张利于保存', '留白极简封皮'],
      en: ['Intangible Heritage Xuan Paper', 'Hand-stitched Binding', 'Acid-free Archival Paper', 'Minimalist Cover']
    }
  },
  {
    id: '2',
    name: { zh: '《岫》青绿山水香器', en: 'Xiu: Cyan Landscape Incense Burner' },
    category: { zh: '生活', en: 'Lifestyle' },
    price: 245,
    image: 'https://images.unsplash.com/photo-1602143407151-01114192003b?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '取意“云无心以出岫”，将千里江山浓缩于案头。景德镇高温颜色釉烧制，每一道冰裂纹都暗合山川自然的走向，燃香时烟云缭绕，宛若仙境。', 
      en: 'Inspired by "clouds rising from peaks", condensing vast landscapes onto your desk. High-temperature Jingdezhen glazes create crackles that mimic natural mountain veins. When incense burns, it creates a misty ethereal realm.' 
    },
    details: {
      zh: ['景德镇高温颜色釉', '独一无二窑变纹理', '手工修坯成型', '附赠沉香试用装'],
      en: ['Jingdezhen High-temp Glaze', 'Unique Kiln Transmutation', 'Hand-trimmed Shape', 'Agarwood Sample Included']
    }
  },
  {
    id: '3',
    name: { zh: '《空相》线性光影装置', en: 'Void: Linear Light Installation' },
    category: { zh: '装饰', en: 'Decor' },
    price: 890,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '解构传统宫灯形态，以极简金属线条重塑光影虚实。光线穿透的不是玻璃，而是关于空间的留白艺术，如月映空山，为现代居室注入禅意。', 
      en: 'Deconstructing traditional lanterns with minimalist metal lines to reshape light and void. It illuminates not just space, but the art of negative space, like moonlight on an empty mountain, infusing Zen into modern living.' 
    },
    details: {
      zh: ['航空级铝合金', '手工拉丝工艺', '拟自然光色温', '红点设计奖作品'],
      en: ['Aerospace Aluminum', 'Hand-brushed Finish', 'Natural Light Color Temp', 'Red Dot Design Award']
    }
  },
  {
    id: '4',
    name: { zh: '《流墨》非遗植物染丝巾', en: 'Flow: Heritage Plant-Dyed Silk Scarf' },
    category: { zh: '服饰', en: 'Apparel' },
    price: 420,
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '将泼墨山水披挂于身。采用非遗植物染整工艺，在6A级桑蚕丝上定格水墨流动的瞬间。风起时，便是一幅流动的画卷，温婉而有力。', 
      en: 'Wearing a landscape painting. Using intangible heritage plant dyeing on 6A silk to capture the moment of flowing ink. When the wind blows, it becomes a moving scroll, gentle yet powerful.' 
    },
    details: {
      zh: ['6A级桑蚕丝', '草木染非遗工艺', '手工密拷卷边', '艺术典藏礼盒'],
      en: ['Grade 6A Mulberry Silk', 'Natural Plant Dyeing', 'Hand-rolled Hem', 'Art Collection Box']
    }
  },
  {
    id: '5',
    name: { zh: '《竹骨》手工留青书签', en: 'Bone: Hand-Carved Green Bamboo Bookmark' },
    category: { zh: '文具', en: 'Stationery' },
    price: 68,
    image: 'https://images.unsplash.com/photo-1544498963-8a9d18b6c433?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '取冬至前后的楠竹，去青留白。经十八道手工打磨，保留竹肌原本的温润纹理。展卷阅读时，仿佛能闻到山间清风的味道，守住内心的宁静。', 
      en: 'Winter bamboo, stripped and polished eighteen times to reveal its natural, warm texture. Opening a book, one can almost smell the mountain breeze, guarding the tranquility within.' 
    },
    details: {
      zh: ['深山楠竹', '留青雕刻工艺', '手工编织流苏', '天然蜂蜡护理'],
      en: ['Deep Mountain Nan Bamboo', 'Liuqing Carving', 'Hand-woven Tassel', 'Natural Beeswax Care']
    }
  },
  {
    id: '6',
    name: { zh: '《压卷》实心黄铜镇尺', en: 'Anchor: Solid Brass Paperweight' },
    category: { zh: '装饰', en: 'Decor' },
    price: 380,
    image: 'https://images.unsplash.com/photo-1616593871239-2a445d654157?auto=format&fit=crop&q=80&w=1200',
    description: { 
      zh: '以器之“重”，镇心之“浮”。H62黄铜一体成型，未做抗氧化处理，期待与使用者共度岁月，养出独一无二的“包浆”记忆，见证时间的重量。', 
      en: 'Using the weight of the object to settle the floating mind. Solid H62 brass, left untreated to age with the user, developing a unique patina of memories over time, witnessing the weight of time.' 
    },
    details: {
      zh: ['国标H62黄铜', 'CNC精密精雕', '原色无镀层', '真皮防滑底垫'],
      en: ['Standard H62 Brass', 'CNC Precision Carving', 'Uncoated Raw Finish', 'Leather Anti-slip Pad']
    }
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: { zh: '寻找消失的徽州线条', en: 'In Search of Lost Huizhou Lines' },
    excerpt: { 
      zh: '在白墙黛瓦之间，我们试图还原古建筑中那些极简却充满力量的轮廓，将其融入现代文具设计之中。', 
      en: 'Amidst white walls and black tiles, we attempt to restore the minimalist yet powerful contours of ancient architecture into modern stationery design.' 
    },
    content: {
      zh: `
        <p>徽州，一个被山水环抱的名字。在这里，建筑不仅是居住的容器，更是线条艺术的极致表达。</p>
        <p>走在宏村的青石板路上，抬头便是马头墙错落有致的剪影。那些黑色的线条在白墙的映衬下，显得格外清晰、有力。这不仅仅是视觉上的对比，更是一种哲学上的“留白”。古人懂得在繁杂的世界中做减法，留出一片天地给心灵呼吸。</p>
        <p>在 LINIA CRAFT 的设计过程中，我们无数次回到这里寻找灵感。我们的《素笺》系列，其封面的线条比例，正是取自徽州民居窗棂的黄金分割。我们希望，当你拿起这本笔记时，不仅仅是在触摸一张纸，而是在触摸一段凝固的历史。</p>
        <p>现代生活充满了噪音与冗余，我们试图通过设计，将那份来自古老徽州的宁静带回你的书桌。哪怕只是一支笔、一个镇纸，它们所承载的线条，都是对那个极简美学时代的致敬。</p>
      `,
      en: `
        <p>Huizhou, a name embraced by mountains and rivers. Here, architecture is not merely a container for living but the ultimate expression of line art.</p>
        <p>Walking on the bluestone paths of Hongcun, looking up reveals the staggered silhouettes of the Horse Head Walls. Those black lines against the white walls appear exceptionally clear and powerful. This is not just a visual contrast, but a philosophical "negative space." The ancients understood the art of subtraction in a complex world, leaving space for the soul to breathe.</p>
        <p>During the design process at LINIA CRAFT, we returned here countless times for inspiration. The line proportions on the cover of our "Sujian" series are derived from the golden ratio of Huizhou dwelling window lattices. We hope that when you pick up this notebook, you are not just touching paper, but touching a solidified piece of history.</p>
        <p>Modern life is full of noise and redundancy. Through design, we attempt to bring that tranquility from ancient Huizhou back to your desk. Even if it's just a pen or a paperweight, the lines they carry are a tribute to that era of minimalist aesthetics.</p>
      `
    },
    image: 'https://images.unsplash.com/photo-1601131495034-315998a108a8?auto=format&fit=crop&q=80&w=1200',
    date: '2024.05.20',
    author: { zh: '林一', en: 'Lin Yi' }
  },
  {
    id: '2',
    title: { zh: '器物的呼吸感', en: 'The Breath of Objects' },
    excerpt: { 
      zh: '当一件器物被使用时，它才真正获得了生命。探讨人与物之间微妙的共生关系。', 
      en: 'An object only truly gains life when it is used. Exploring the subtle symbiosis between people and things.' 
    },
    content: {
      zh: `
        <p>日本民艺之父柳宗悦曾说：“器物因被使用而美。”</p>
        <p>在工业化生产泛滥的今天，我们往往被“崭新”所吸引。然而，LINIA CRAFT 相信，真正的美是在时间的长河中慢慢浮现的。黄铜氧化后的色泽，皮革使用后的褶皱，木材把玩后的包浆，这些都是时间的痕迹，是器物与使用者共同呼吸的证明。</p>
        <p>我们设计的每一个产品，都预留了“变化”的空间。我们的黄铜镇纸没有做封釉处理，因为它期待着被你的手汗氧化，变成独一无二的古铜色；我们的植鞣皮笔袋，会随着你的使用习惯而改变形状，最终成为你身体的延伸。</p>
        <p>这是一种共生关系。你照顾器物，器物也反过来滋养你的生活。在每一次触摸、每一次使用中，你与它建立了私密的连接。这便是器物的“呼吸感”。</p>
      `,
      en: `
        <p>Soetsu Yanagi, the father of the Japanese folk crafts movement, once said, "Objects are beautiful because they are used."</p>
        <p>In today's flood of industrial production, we are often attracted by the "brand new." However, LINIA CRAFT believes that true beauty emerges slowly over the river of time. The patina of oxidized brass, the creases of used leather, the sheen of handled wood—these are the traces of time, proof that the object breathes together with its user.</p>
        <p>Every product we design reserves space for "change." Our brass paperweights are uncoated because they await oxidation from your touch, turning into a unique antique bronze; our vegetable-tanned leather pencil cases will change shape with your usage habits, ultimately becoming an extension of your body.</p>
        <p>This is a symbiotic relationship. You care for the object, and the object, in turn, nourishes your life. In every touch, every use, you establish a private connection with it. This is the "breath" of objects.</p>
      `
    },
    image: 'https://images.unsplash.com/photo-1616489953240-a59564619a31?auto=format&fit=crop&q=80&w=1200',
    date: '2024.04.15',
    author: { zh: '苏木', en: 'Su Mu' }
  },
  {
    id: '3',
    title: { zh: '纸张的温度', en: 'Temperature of Paper' },
    excerpt: { 
      zh: '走进安徽深山的古法造纸坊，记录一张手工宣纸诞生的七十二道工序。', 
      en: 'Walking into an ancient paper mill deep in Anhui mountains, documenting the 72 processes behind a sheet of handmade Xuan paper.' 
    },
    content: {
      zh: `
        <p>在这个屏幕统治一切的时代，纸张似乎显得有些过时。但在我们看来，纸张的温度是任何高清屏幕都无法模拟的。</p>
        <p>为了寻找最合适的书写载体，我们深入安徽泾县的深山。那里依然保留着延续千年的古法造纸术。选料、蒸煮、漂白、打浆、捞纸、晒纸……七十二道工序，道道需要匠人的心血与经验。尤其是捞纸，那是一门由于水与时间博弈的艺术，多一分则厚，少一分则薄。</p>
        <p>当你触摸到我们的《素笺》系列时，你摸到的不仅仅是植物纤维的交织，更是山间清泉的凉意，是晒纸场阳光的暖意，是匠人双手的温度。</p>
        <p>笔尖划过纸面发出的沙沙声，是书写者与造纸者跨越时空的对话。在这个瞬间，焦虑消散，只剩下纯粹的专注与宁静。</p>
      `,
      en: `
        <p>In an era ruled by screens, paper might seem outdated. But in our view, the temperature of paper is something no high-definition screen can simulate.</p>
        <p>In search of the perfect writing medium, we ventured deep into the mountains of Jing County, Anhui. There, the ancient method of papermaking, spanning a thousand years, is still preserved. Material selection, steaming, bleaching, pulping, scooping, drying... seventy-two processes, each requiring the artisan's blood, sweat, and experience. Scooping the paper, in particular, is an art of gambling with water and time; a bit too much makes it thick, a bit too little makes it thin.</p>
        <p>When you touch our "Sujian" series, you are touching not just the interweaving of plant fibers, but the coolness of mountain springs, the warmth of the sun in the drying yard, and the temperature of the artisan's hands.</p>
        <p>The scratching sound of the pen tip across the paper is a dialogue across time and space between the writer and the papermaker. In this moment, anxiety dissipates, leaving only pure focus and tranquility.</p>
      `
    },
    image: 'https://images.unsplash.com/photo-1529402562444-c68962db66f3?auto=format&fit=crop&q=80&w=1200',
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
