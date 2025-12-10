import React, { useState } from 'react';
import Header from './components/Header';
import InputArea from './components/InputArea';
import ResultSegment from './components/ResultSegment';
import { translateJapaneseText } from './services/geminiService';
import { TranslationResponse, LoadingState } from './types';
import { AlertCircle, BookOpenCheck } from 'lucide-react';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<TranslationResponse | null>(null);
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    
    setLoadingState(LoadingState.LOADING);
    setErrorMessage(null);
    setResult(null);

    try {
      const data = await translateJapaneseText(inputText);
      setResult(data);
      setLoadingState(LoadingState.SUCCESS);
    } catch (error) {
      setLoadingState(LoadingState.ERROR);
      setErrorMessage("Translation failed. Please verify your API key or try again with a shorter text segment.");
      console.error(error);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setLoadingState(LoadingState.IDLE);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column (Input) - Sticky on Desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit space-y-4">
            <div className="mb-2">
              <h2 className="text-lg font-bold text-slate-800">Source Text</h2>
              <p className="text-sm text-slate-500">Paste Japanese formal text below.</p>
            </div>
            <InputArea 
              value={inputText}
              onChange={setInputText}
              onTranslate={handleTranslate}
              onClear={handleClear}
              isLoading={loadingState === LoadingState.LOADING}
            />
            
            <div className="bg-blue-50 text-blue-800 p-4 rounded-lg text-xs leading-5 border border-blue-100">
               <strong>Tip:</strong> This tool is optimized for formal written Japanese (kaki-kotoba), contracts, and academic text. It breaks down long complex sentences into logical chunks for precise interpretation.
            </div>
          </div>

          {/* Right Column (Output) */}
          <div className="lg:col-span-7 space-y-4">
             <div className="mb-2 flex justify-between items-end">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Deep Translation</h2>
                <p className="text-sm text-slate-500">
                  {loadingState === LoadingState.SUCCESS && result 
                    ? `Analysis complete: ${result.segments.length} segments found.` 
                    : 'Results will appear here.'}
                </p>
              </div>
            </div>

            {loadingState === LoadingState.ERROR && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 text-red-700">
                <AlertCircle className="shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="font-semibold">Error</p>
                  <p className="text-sm">{errorMessage}</p>
                </div>
              </div>
            )}

            {loadingState === LoadingState.IDLE && !result && (
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-12 flex flex-col items-center justify-center text-center text-slate-400 h-[400px]">
                <BookOpenCheck size={48} className="mb-4 text-slate-300" />
                <p className="text-lg font-medium text-slate-500">Ready to Translate</p>
                <p className="text-sm mt-2 max-w-xs">Enter text on the left to generate a detailed clause-by-clause breakdown and translation.</p>
              </div>
            )}
            
            {result && (
              <div className="space-y-6">
                {result.segments.map((segment, index) => (
                  <ResultSegment 
                    key={index} 
                    segment={segment} 
                    index={index} 
                  />
                ))}
                
                <div className="text-center py-8 text-slate-400 text-sm">
                  --- End of Translation ---
                </div>
              </div>
            )}

            {loadingState === LoadingState.LOADING && (
               <div className="space-y-4 animate-pulse">
                 {[1, 2, 3].map((i) => (
                   <div key={i} className="h-48 bg-slate-200 rounded-xl w-full"></div>
                 ))}
               </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;