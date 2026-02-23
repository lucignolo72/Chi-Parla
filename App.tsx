
import React, { useState, useCallback, useEffect } from 'react';
import { QUOTES } from './constants';
import { QuizState } from './types';
import ScoreBoard from './components/ScoreBoard';
import QuizCard from './components/QuizCard';
import { getDeepDive } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<QuizState>({
    currentQuoteIndex: 0,
    score: 0,
    isAnswered: false,
    selectedAuthor: null,
    history: [],
    isFinished: false,
  });

  const [deepDive, setDeepDive] = useState<string | null>(null);
  const [loadingDeepDive, setLoadingDeepDive] = useState(false);

  const currentQuote = QUOTES[state.currentQuoteIndex];

  const handleAnswer = (author: string) => {
    const correct = author === currentQuote.author;
    setState(prev => ({
      ...prev,
      isAnswered: true,
      selectedAuthor: author,
      score: correct ? prev.score + 1 : prev.score,
      history: [...prev.history, { quoteId: currentQuote.id, correct }]
    }));
  };

  const handleNext = () => {
    setDeepDive(null);
    if (state.currentQuoteIndex < QUOTES.length - 1) {
      setState(prev => ({
        ...prev,
        currentQuoteIndex: prev.currentQuoteIndex + 1,
        isAnswered: false,
        selectedAuthor: null,
      }));
    } else {
      setState(prev => ({ ...prev, isFinished: true }));
    }
  };

  const handleDeepDive = async () => {
    setLoadingDeepDive(true);
    const text = await getDeepDive(currentQuote.text, currentQuote.author);
    setDeepDive(text || "Errore nel caricamento.");
    setLoadingDeepDive(false);
  };

  const restart = () => {
    setState({
      currentQuoteIndex: 0,
      score: 0,
      isAnswered: false,
      selectedAuthor: null,
      history: [],
      isFinished: false,
    });
    setDeepDive(null);
  };

  if (state.isFinished) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white p-12 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-slate-200">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-slate-800 mb-2">Quiz Completato!</h2>
          <p className="text-slate-500 mb-8 text-lg font-medium">Ottimo lavoro, hai terminato il percorso letterario.</p>
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
            <div className="text-sm text-slate-400 uppercase tracking-widest font-bold mb-1">Punteggio Finale</div>
            <div className="text-6xl font-black text-blue-600">{state.score} / {QUOTES.length}</div>
          </div>
          <button 
            onClick={restart}
            className="w-full bg-slate-900 text-white py-4 px-8 rounded-xl font-bold text-xl hover:bg-slate-800 transition-colors shadow-lg"
          >
            Riprova il Test
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <ScoreBoard 
          score={state.score} 
          total={QUOTES.length} 
          currentIndex={state.currentQuoteIndex} 
        />
        
        <QuizCard 
          quote={currentQuote} 
          onAnswer={handleAnswer} 
          isAnswered={state.isAnswered}
          selectedAuthor={state.selectedAuthor}
        />

        {state.isAnswered && (
          <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Feedback & Info Section */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className={`p-6 flex items-center gap-4 ${state.selectedAuthor === currentQuote.author ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                <div className="p-2 bg-white/20 rounded-lg">
                   {state.selectedAuthor === currentQuote.author ? (
                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   ) : (
                     <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                   )}
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider opacity-80">
                    {state.selectedAuthor === currentQuote.author ? 'Esatto!' : 'Ops, riprova...'}
                  </div>
                  <div className="text-2xl font-bold">
                    {currentQuote.author}
                  </div>
                </div>
              </div>

              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Opera</h4>
                  <p className="text-lg font-semibold text-slate-800 mb-6">{currentQuote.work}</p>
                  
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Periodo e Movimento</h4>
                  <p className="text-slate-700 leading-relaxed font-medium">
                    {currentQuote.period} — <span className="text-blue-600">{currentQuote.movement}</span>
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Stile e Poetica</h4>
                  <p className="text-slate-600 leading-relaxed italic">
                    {currentQuote.style}
                  </p>
                </div>
              </div>
              
              <div className="px-8 pb-8 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleNext}
                  className="flex-1 bg-blue-600 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                  Prossima Citazione
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                <button 
                  onClick={handleDeepDive}
                  disabled={loadingDeepDive || !!deepDive}
                  className="flex-1 bg-slate-100 text-slate-700 py-4 px-8 rounded-xl font-bold text-lg hover:bg-slate-200 transition-colors border border-slate-200 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loadingDeepDive ? 'Analisi in corso...' : deepDive ? 'Analisi completata' : 'Approfondimento AI'}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* AI Deep Dive Section */}
            {deepDive && (
              <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200 shadow-inner animate-in zoom-in-95 duration-300">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-amber-100 p-2 rounded-lg text-amber-700">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 011.414 0l.707.707a1 1 0 11-1.414 1.414l-.707-.707a1 1 0 010-1.414zM16.243 17.657l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 01-1.414 1.414z" />
                    </svg>
                  </span>
                  <h3 className="text-amber-900 font-bold text-xl uppercase tracking-wider">L'Angolo dell'Esperto</h3>
                </div>
                <div className="text-amber-800 leading-relaxed text-lg italic whitespace-pre-wrap">
                  {deepDive}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
