import React, { useState } from 'react';
import { TranslationSegment } from '../types';
import { Info, Copy, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface ResultSegmentProps {
  segment: TranslationSegment;
  index: number;
}

const ResultSegment: React.FC<ResultSegmentProps> = ({ segment, index }) => {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const handleCopy = () => {
    navigator.clipboard.writeText(segment.translation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6 transition-all hover:shadow-md">
      {/* Header/Main Translation */}
      <div className="p-5 border-b border-slate-100 relative group">
        <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleCopy}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-md transition-colors"
            title="Copy Translation"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
          >
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <div className="mb-3 pr-8">
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold text-slate-400 bg-slate-100 mb-2">
            SEGMENT {index + 1}
          </span>
          <p className="text-lg font-serif-jp text-slate-800 leading-loose border-l-4 border-indigo-200 pl-4">
            {segment.original}
          </p>
        </div>
        
        <div className="mt-4">
          <h3 className="text-xl font-medium text-indigo-900 leading-relaxed">
            {segment.translation}
          </h3>
        </div>
      </div>

      {/* Analysis Section */}
      {isExpanded && (
        <div className="bg-slate-50/50 p-5 space-y-4 text-sm animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-indigo-50/50 rounded-lg p-3 border border-indigo-100">
              <h4 className="flex items-center gap-2 text-indigo-800 font-semibold mb-2">
                <Info size={14} />
                Grammar & Structure
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {segment.explanation}
              </p>
            </div>
            
            <div className="bg-amber-50/50 rounded-lg p-3 border border-amber-100">
              <h4 className="flex items-center gap-2 text-amber-800 font-semibold mb-2">
                <Info size={14} />
                Nuance & Tone
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {segment.nuance}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultSegment;