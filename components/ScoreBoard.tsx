
import React from 'react';

interface ScoreBoardProps {
  score: number;
  total: number;
  currentIndex: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, total, currentIndex }) => {
  const progress = ((currentIndex + 1) / total) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Chi parla?</h1>
          <p className="text-slate-500 font-medium">Test di letteratura italiana</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-blue-600 uppercase tracking-wide">Punteggio</div>
          <div className="text-3xl font-black text-slate-800">{score} <span className="text-slate-300">/ {total}</span></div>
        </div>
      </div>
      <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full transition-all duration-500 ease-out" 
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default ScoreBoard;
