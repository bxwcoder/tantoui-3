import React from 'react';

const Header: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center px-6 z-50 pt-safe">
    <h1 className="text-lg font-black tracking-tight text-blue-600">当番医検索</h1>
  </header>
);

export default Header;