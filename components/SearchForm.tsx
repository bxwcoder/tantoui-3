import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { PREFECTURES } from '../constants';

const SearchForm: React.FC<{ onSearch: (p: string) => void, disabled: boolean }> = ({ onSearch, disabled }) => {
  const [selected, setSelected] = useState("");

  return (
    <div className="flex gap-2">
      <select 
        className="flex-1 h-12 px-4 bg-white border border-slate-200 rounded-xl text-[16px] appearance-none"
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
      >
        <option value="">都道府県を選択</option>
        {PREFECTURES.map(p => <option key={p} value={p}>{p}</option>)}
      </select>
      
      <button
        onClick={() => selected && onSearch(selected)}
        disabled={disabled || !selected}
        className="h-12 w-12 flex items-center justify-center bg-blue-600 text-white rounded-xl active:scale-95 transition-transform disabled:opacity-50"
      >
        <Search size={20} />
      </button>
    </div>
  );
};

export default SearchForm;