
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-black/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-light tracking-tighter mb-6">LINIA CRAFT</h2>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed mb-8">
              我们相信线条的力量，致力于将现代设计美学与中国传统工艺相结合，
              为您的日常生活带来一丝宁静与灵感。
            </p>
            <div className="flex space-x-4">
              {['微博', '微信', '小红书', 'Instagram'].map(social => (
                <span key={social} className="text-xs text-gray-400 hover:text-black cursor-pointer transition-colors border-b border-transparent hover:border-black">
                  {social}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">快速导航</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-black transition-colors">所有产品</Link></li>
              <li><Link to="/shop" className="hover:text-black transition-colors">新品推荐</Link></li>
              <li><Link to="/contact" className="hover:text-black transition-colors">联系我们</Link></li>
              <li><Link to="/" className="hover:text-black transition-colors">设计理念</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">订阅我们</h3>
            <p className="text-xs text-gray-400 mb-4">获取最新的文创资讯与专属优惠。</p>
            <div className="flex border-b border-black pb-2">
              <input 
                type="email" 
                placeholder="您的电子邮箱" 
                className="bg-transparent text-sm w-full outline-none placeholder:text-gray-300"
              />
              <button className="text-xs font-bold tracking-tighter">提交</button>
            </div>
          </div>
        </div>

        <div className="border-t border-black/5 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] tracking-widest text-gray-300 uppercase">
          <p>© 2024 LINIA CRAFT. 保留所有权利.</p>
          <div className="flex space-x-8">
            <span className="hover:text-black cursor-pointer">隐私政策</span>
            <span className="hover:text-black cursor-pointer">服务条款</span>
            <span className="hover:text-black cursor-pointer">退换货政策</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
