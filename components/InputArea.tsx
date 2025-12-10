import React from 'react';
import { ArrowRightCircle, Sparkles, Trash2 } from 'lucide-react';

interface InputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onTranslate: () => void;
  onClear: () => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ value, onChange, onTranslate, onClear, isLoading }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full min-h-[400px]">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
        <h2 className="font-semibold text-slate-700 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          Original Japanese
        </h2>
        {value && (
          <button 
            onClick={onClear}
            disabled={isLoading}
            className="text-slate-400 hover:text-red-500 transition-colors text-sm flex items-center gap-1"
          >
            <Trash2 size={14} /> Clear
          </button>
        )}
      </div>
      
      <textarea
        className="flex-grow w-full p-4 resize-none outline-none text-lg leading-relaxed font-serif-jp text-slate-800 placeholder:text-slate-300 placeholder:font-sans"
        placeholder="在此粘贴需要精读翻译的日语文章 (支持书面语、条款、合同等)..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
      />
      
      <div className="p-4 bg-white border-t border-slate-100 flex justify-end">
        <button
          onClick={onTranslate}
          disabled={!value.trim() || isLoading}
          className={`
            flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all shadow-md
            ${!value.trim() || isLoading 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
              : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg active:scale-95'}
          `}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Deep Translate
              <ArrowRightCircle size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputArea;