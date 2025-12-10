import React from 'react';
import { BookOpen, Languages } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <Languages size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Profound Translator</h1>
            <p className="text-xs text-slate-500 font-medium">Japanese Formal Text Analysis</p>
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-4 text-sm text-slate-600">
           <span className="flex items-center gap-1">
             <BookOpen size={16} />
             <span>Deep Context</span>
           </span>
           <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs font-semibold uppercase">
             Gemini 2.5 Flash
           </span>
        </div>
      </div>
    </header>
  );
};

export default Header;