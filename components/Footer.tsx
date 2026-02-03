import React from 'react';
import { Search, Heart, User } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-100 flex justify-around items-center px-6 z-50 pb-safe">
    <button className="flex flex-col items-center gap-1 text-blue-600">
      <Search size={24} />
      <span className="text-[10px] font-bold">検索</span>
    </button>
    <button className="flex flex-col items-center gap-1 text-slate-400">
      <Heart size={24} />
      <span className="text-[10px] font-bold">お気に入り</span>
    </button>
    <button className="flex flex-col items-center gap-1 text-slate-400">
      <User size={24} />
      <span className="text-[10px] font-bold">マイページ</span>
    </button>
  </footer>
);

export default Footer;